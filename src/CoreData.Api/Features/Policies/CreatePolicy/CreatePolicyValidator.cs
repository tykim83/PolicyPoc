using CoreData.Api.Features.Policies.Shared;
using FluentValidation;

namespace CoreData.Api.Features.Policies.CreatePolicy;

public sealed class CreatePolicyValidator : AbstractValidator<CreatePolicyRequest>
{
    public CreatePolicyValidator()
    {
        Include(new PolicyFormValidator());
    }
}
