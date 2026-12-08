namespace CoreData.Api.Shared.Model;

// Postal address. Everything that has an address has a list of them:
// entities (insurers, brokers, policyholders...) and named drivers.
public sealed record Address
{
    // Kept across edits: a policy points at a policyholder's addresses by id.
    public string Id { get; init; } = "";
    public string? LocationType { get; init; }      // Picklists.AddressLocationTypes
    public string? Region { get; init; }            // Picklists.Regions
    public DateOnly? StartDate { get; init; }
    public DateOnly? EndDate { get; init; }

    public string? Line1 { get; init; }
    public string? Line2 { get; init; }
    public string? Line3 { get; init; }
    public string? Town { get; init; }
    public string? County { get; init; }
    public string? Postcode { get; init; }
    public string? Country { get; init; }

    // New addresses come without an id and get one; existing ones keep theirs.
    public static IReadOnlyList<Address> WithIds(IEnumerable<Address> addresses) =>
        addresses.Select(a => a with { Id = Ids.KeepOrNew(a.Id) }).ToList();
}
