using CoreData.Api.Shared;
using CoreData.Api.Shared.Cosmos;

namespace CoreData.Api.Features.Entities.Shared;

public static class EntityNames
{
    // An organisation with the same name and one of the same roles already exists → pick that one instead.
    // Not checked for people: two people can share a name.
    public static async Task<EntityDocument?> FindSameOrganisationAsync(this CosmosContainers cosmos, EntityFormRequest request, string? exceptId, CancellationToken ct)
    {
        if (request.IsPerson) return null;

        var name = request.Name!.Trim();
        var sameName = await cosmos.Entity.GetItemLinqQueryable<EntityDocument>()
            .Where(e => e.Type == EntityDocument.DocumentType && e.Active && e.EntityType == EntityTypes.Organisation)
            .Where(e => e.Name.Equals(name, StringComparison.OrdinalIgnoreCase))
            .ToListAsync(ct);

        return sameName.FirstOrDefault(e => e.Id != exceptId && e.Roles.Intersect(request.Roles).Any());
    }
}
