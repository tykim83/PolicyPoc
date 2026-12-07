using CoreData.Api.Features.Policies.Shared;
using FluentValidation;

namespace CoreData.Api.Features.Policies.UpdatePolicy;

public sealed class UpdatePolicyValidator : AbstractValidator<UpdatePolicyRequest>
{
    public UpdatePolicyValidator()
    {
        RuleFor(x => x.Id).Must(id => Guid.TryParse(id, out _)).WithMessage("id must be a GUID");
        Include(new PolicyFormValidator());
    }
}
