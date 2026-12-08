using FluentValidation;

namespace CoreData.Api.Features.Policies.Shared;

// Rules that only need the form itself. Rules that need the database
// (client, scheme, insurer, brokers) are in PolicyReferenceResolver.
public sealed class PolicyFormRequestValidator : AbstractValidator<PolicyFormRequest>
{
    public PolicyFormRequestValidator()
    {
        // Step 1 – client
        RuleFor(x => x.ClientId).NotEmpty().WithMessage("Select a client");
        RuleFor(x => x.SchemeId).NotEmpty().WithMessage("Select a scheme");

        // Step 2 – policy details
        RuleFor(x => x.PolicyType).Must(BeOneOf(PolicyLookups.PolicyTypes)).WithMessage("Select a policy type");
        RuleFor(x => x.PolicyNumber).NotEmpty().MaximumLength(50);
        RuleFor(x => x.CoverType).Must(BeOneOf(PolicyLookups.CoverTypes)).WithMessage("Select a cover type");
        RuleFor(x => x.StartDate).NotNull().WithMessage("Start date is required");
        RuleFor(x => x.EndDate)
            .GreaterThanOrEqualTo(x => x.StartDate)
            .When(x => x.EndDate is not null && x.StartDate is not null)
            .WithMessage("End date must be after start date");
        RuleFor(x => x.CancelledDate).NotNull().When(x => x.Cancelled).WithMessage("Cancelled date is required");
        RuleFor(x => x.YearOfAccount).InclusiveBetween(2000, 2100).When(x => x.YearOfAccount is not null);
        RuleFor(x => x.ClassOfBusiness).Must(BeOneOf(PolicyLookups.ClassesOfBusiness)).When(x => x.ClassOfBusiness is not null);
        RuleFor(x => x.SubClassOfBusiness).Must(BeOneOf(PolicyLookups.SubClassesOfBusiness)).When(x => x.SubClassOfBusiness is not null);
        RuleFor(x => x.Deductible).GreaterThanOrEqualTo(0).When(x => x.Deductible is not null);

        // Step 3 – brokers
        RuleFor(x => x.BrokerIds).Must(ids => ids.Distinct().Count() == ids.Count).WithMessage("The same broker is added twice");

        // Step 4 – people
        // The policyholder is never the client: at least one is always captured.
        RuleFor(x => x.Policyholders).NotEmpty().WithMessage("Add at least one policyholder");
        RuleFor(x => x.Policyholders).Must(h => AreUnique(h.Select(p => p.Id))).WithMessage("Two policyholders have the same id");
        RuleFor(x => x.Drivers).Must(d => AreUnique(d.Select(p => p.Id))).WithMessage("Two drivers have the same id");
        RuleForEach(x => x.Policyholders).ChildRules(holder =>
        {
            holder.RuleFor(h => h.Type).Must(BeOneOf(PolicyLookups.PolicyholderTypes)).WithMessage("Select Person or Organisation");
            holder.RuleFor(h => h.Name).NotEmpty().When(h => h.Type == "Organisation").WithMessage("Organisation name is required");
            holder.RuleFor(h => h.LastName).NotEmpty().When(h => h.Type == "Person").WithMessage("Last name is required");
            holder.RuleFor(h => h.Vulnerability).SetValidator(new VulnerabilityValidator()!).When(h => h.Vulnerability is not null);
        });

        RuleForEach(x => x.Drivers).ChildRules(driver =>
        {
            driver.RuleFor(d => d.LastName).NotEmpty().WithMessage("Last name is required");
            driver.RuleFor(d => d.StartDate).NotNull().WithMessage("Date cover started is required");
            driver.RuleFor(d => d.EndDate)
                .GreaterThanOrEqualTo(d => d.StartDate)
                .When(d => d.EndDate is not null && d.StartDate is not null)
                .WithMessage("Date cover ended must be after date cover started");
            driver.RuleFor(d => d.Vulnerability).SetValidator(new VulnerabilityValidator()!).When(d => d.Vulnerability is not null);
        });

        // Step 5 – vehicles
        RuleForEach(x => x.Vehicles).ChildRules(vehicle =>
        {
            vehicle.RuleFor(v => v.Registration).NotEmpty().MaximumLength(10).WithMessage("Registration is required");
            vehicle.RuleFor(v => v.EndDate)
                .GreaterThanOrEqualTo(v => v.StartDate)
                .When(v => v.EndDate is not null && v.StartDate is not null)
                .WithMessage("Date cover ended must be after date cover started");
        });

        // Step 6 – excesses: no negative amounts anywhere
        RuleFor(x => x).Must(NotHaveNegativeExcess).WithName("excess").WithMessage("Excess amounts cannot be negative");
    }

    private static Func<string?, bool> BeOneOf(string[] allowed) => value => value is not null && allowed.Contains(value);

    // New people come without an id; the ids that are sent must not repeat.
    private static bool AreUnique(IEnumerable<string?> ids)
    {
        var sent = ids.Where(id => !string.IsNullOrWhiteSpace(id)).ToList();
        return sent.Distinct().Count() == sent.Count;
    }

    private static bool NotHaveNegativeExcess(PolicyFormRequest form)
    {
        var all = new[] { form.Excess, form.AnyDriverUnnamed.ExcessOverride }
            .Concat(form.Policyholders.Select(h => h.ExcessOverride))
            .Concat(form.Drivers.Select(d => d.ExcessOverride))
            .OfType<Excess>()
            .SelectMany(e => e.All())
            .OfType<ExcessAmount>();

        return all.All(a => a.Compulsory is null or >= 0 && a.Voluntary is null or >= 0);
    }

    private sealed class VulnerabilityValidator : AbstractValidator<Vulnerability>
    {
        public VulnerabilityValidator()
        {
            RuleFor(v => v.Adaptation).Must(BeOneOf(PolicyLookups.Adaptations)).WithMessage("Select an adaptation");
            RuleFor(v => v.Other).NotEmpty().When(v => v.Adaptation == "OtherRequirements").WithMessage("Describe the other requirement(s)");
        }
    }
}
