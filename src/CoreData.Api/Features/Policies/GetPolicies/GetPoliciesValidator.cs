using CoreData.Api.Features.Policies.Shared;
using CoreData.Api.Shared.Constants;
using FluentValidation;

namespace CoreData.Api.Features.Policies.GetPolicies;

public sealed class GetPoliciesValidator : AbstractValidator<GetPoliciesRequest>
{
    public GetPoliciesValidator()
    {
        RuleFor(x => x.PolicyType)
            .Must(value => Picklists.PolicyTypes.Contains(value))
            .When(x => x.PolicyType is not null)
            .WithMessage($"policyType must be one of: {string.Join(", ", Picklists.PolicyTypes)}");

        RuleFor(x => x.ClassOfBusiness)
            .Must(value => Picklists.ClassesOfBusiness.Contains(value))
            .When(x => x.ClassOfBusiness is not null)
            .WithMessage($"classOfBusiness must be one of: {string.Join(", ", Picklists.ClassesOfBusiness)}");

        RuleFor(x => x.Search)
            .MaximumLength(50);
    }
}
