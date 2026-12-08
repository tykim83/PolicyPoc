using CoreData.Api.Shared.Constants;
using CoreData.Api.Shared.Model;
using FluentValidation;

namespace CoreData.Api.Features.Entities.Shared;

public sealed class EntityFormRequestValidator : AbstractValidator<EntityFormRequest>
{
    public EntityFormRequestValidator()
    {
        RuleFor(x => x.EntityType).Must(t => EntityTypes.All.Contains(t)).WithMessage("Select Person or Organisation");

        RuleFor(x => x.Name).NotEmpty().When(x => !x.IsPerson).WithMessage("Organisation name is required").MaximumLength(200);
        RuleFor(x => x.LastName).NotEmpty().When(x => x.IsPerson).WithMessage("Last name is required").MaximumLength(100);
        RuleFor(x => x.FirstName).MaximumLength(100);
        RuleFor(x => x.MiddleName).MaximumLength(100);
        RuleFor(x => x.Title).Must(t => Picklists.Titles.Contains(t)).When(x => x.Title is not null).WithMessage("Select a title");
        RuleFor(x => x.Vulnerability).SetValidator(new VulnerabilityValidator()!).When(x => x.Vulnerability is not null);

        RuleFor(x => x.Email).MaximumLength(200);
        RuleFor(x => x.Phone).MaximumLength(30);

        RuleFor(x => x.Addresses).Must(a => Ids.AreUnique(a.Select(x => x.Id))).WithMessage("Two addresses have the same id");
        RuleForEach(x => x.Addresses).SetValidator(new AddressValidator());

        RuleFor(x => x.Roles).NotEmpty().WithMessage("Give the entity at least one role");
        RuleForEach(x => x.Roles)
            .Must(role => EntityRoles.All.Contains(role))
            .WithMessage($"Role must be one of: {string.Join(", ", EntityRoles.All)}");
    }
}
