using CoreData.Api.Features.Entities.Shared;
using FluentValidation;

namespace CoreData.Api.Features.Entities.GetEntities;

public sealed class GetEntitiesValidator : AbstractValidator<GetEntitiesRequest>
{
    public GetEntitiesValidator()
    {
        RuleFor(x => x.Role)
            .Must(role => EntityRoles.All.Contains(role))
            .When(x => x.Role is not null)
            .WithMessage($"role must be one of: {string.Join(", ", EntityRoles.All)}");
    }
}
