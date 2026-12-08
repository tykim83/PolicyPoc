using CoreData.Api.Shared.Constants;
using FluentValidation;

namespace CoreData.Api.Shared.Model;

// Rules for one address; every field is optional for now.
public sealed class AddressValidator : AbstractValidator<Address>
{
    public AddressValidator()
    {
        RuleFor(a => a.LocationType).Must(t => Picklists.AddressLocationTypes.Contains(t)).When(a => a.LocationType is not null).WithMessage("Select a location type");
        RuleFor(a => a.Region).Must(r => Picklists.Regions.Contains(r)).When(a => a.Region is not null).WithMessage("Select a region");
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
