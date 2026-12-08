using FluentValidation;

namespace CoreData.Api.Shared;

// Postal address. Everything that has an address has a list of them:
// entities (insurers, brokers, policyholders...) and named drivers.
public sealed record Address
{
    // Kept across edits: a policy points at a policyholder's addresses by id.
    public string Id { get; init; } = "";
    public string? LocationType { get; init; }      // Billing, Correspondence...
    public string? Region { get; init; }
    public DateOnly? StartDate { get; init; }
    public DateOnly? EndDate { get; init; }

    public string? Line1 { get; init; }
    public string? Line2 { get; init; }
    public string? Line3 { get; init; }
    public string? Town { get; init; }
    public string? County { get; init; }
    public string? Postcode { get; init; }
    public string? Country { get; init; }

    public static readonly string[] LocationTypes = ["Billing", "Correspondence", "Instructing", "Depot"];

    // Same list as the policy region for now.
    public static readonly string[] Regions = ["UK", "UK Branch", "Ireland"];

    // New addresses come without an id and get one; existing ones keep theirs.
    public static IReadOnlyList<Address> WithIds(IEnumerable<Address> addresses) =>
        addresses.Select(a => a with { Id = Ids.KeepOrNew(a.Id) }).ToList();

    public static bool HaveUniqueIds(IEnumerable<Address> addresses) => Ids.AreUnique(addresses.Select(a => a.Id));
}

// Rules for one address; every field is optional for now.
public sealed class AddressValidator : AbstractValidator<Address>
{
    public AddressValidator()
    {
        RuleFor(a => a.LocationType).Must(t => Address.LocationTypes.Contains(t)).When(a => a.LocationType is not null).WithMessage("Select a location type");
        RuleFor(a => a.Region).Must(r => Address.Regions.Contains(r)).When(a => a.Region is not null).WithMessage("Select a region");
        RuleFor(a => a.EndDate)
            .GreaterThanOrEqualTo(a => a.StartDate)
            .When(a => a.EndDate is not null && a.StartDate is not null)
            .WithMessage("End date must be after start date");
        RuleFor(a => a.Line1).MaximumLength(100);
        RuleFor(a => a.Line2).MaximumLength(100);
        RuleFor(a => a.Line3).MaximumLength(100);
        RuleFor(a => a.Town).MaximumLength(100);
        RuleFor(a => a.County).MaximumLength(100);
        RuleFor(a => a.Postcode).MaximumLength(10);
        RuleFor(a => a.Country).MaximumLength(100);
    }
}
