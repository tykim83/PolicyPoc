using CoreData.Api.Features.Entities.Shared;
using FluentValidation;

namespace CoreData.Api.Features.Entities.CreateEntity;

public sealed class CreateEntityValidator : AbstractValidator<CreateEntityRequest>
{
    public CreateEntityValidator()
    {
        RuleFor(x => x.Name).NotEmpty().WithMessage("Organisation name is required").MaximumLength(200);
        RuleFor(x => x.Phone).MaximumLength(30);

        RuleFor(x => x.Roles).NotEmpty().WithMessage("Give the entity at least one role");
        RuleForEach(x => x.Roles)
            .Must(role => EntityRoles.All.Contains(role))
            .WithMessage($"Role must be one of: {string.Join(", ", EntityRoles.All)}");
    }
}
