using CoreData.Api.Features.Policies.Shared;
using FluentValidation;

namespace CoreData.Api.Features.Policies.GetPolicies;

public sealed class GetPoliciesValidator : AbstractValidator<GetPoliciesRequest>
{
    public GetPoliciesValidator()
    {
        RuleFor(x => x.PolicyType)
            .Must(value => PolicyLookups.PolicyTypes.Contains(value))
            .When(x => x.PolicyType is not null)
            .WithMessage($"policyType must be one of: {string.Join(", ", PolicyLookups.PolicyTypes)}");

        RuleFor(x => x.ClassOfBusiness)
            .Must(value => PolicyLookups.ClassesOfBusiness.Contains(value))
            .When(x => x.ClassOfBusiness is not null)
            .WithMessage($"classOfBusiness must be one of: {string.Join(", ", PolicyLookups.ClassesOfBusiness)}");

        RuleFor(x => x.Search)
            .MaximumLength(50);
    }
}
