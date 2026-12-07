using FluentValidation;

namespace CoreData.Api.Features.Entities.GetEntityById;

public sealed class GetEntityByIdValidator : AbstractValidator<GetEntityByIdRequest>
{
    public GetEntityByIdValidator()
    {
        RuleFor(x => x.Id)
            .Must(id => Guid.TryParse(id, out _))
            .WithMessage("id must be a GUID");
    }
}
