using FluentValidation;

namespace CoreData.Api.Features.Policies.GetPolicyById;

public sealed class GetPolicyByIdValidator : AbstractValidator<GetPolicyByIdRequest>
{
    public GetPolicyByIdValidator()
    {
        RuleFor(x => x.Id)
            .Must(id => Guid.TryParse(id, out _))
            .WithMessage("id must be a GUID");
    }
}
