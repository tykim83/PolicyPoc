using CoreData.Api.Features.Entities.Shared;
using CoreData.Api.Shared.Http;
using CoreData.Api.Shared;
using Microsoft.AspNetCore.Http;

namespace CoreData.Api.Features.Entities.CreateEntity;

public sealed record CreateEntityRequest
{
    public string Name { get; init; } = "";
    public string? Phone { get; init; }
    public Address? Address { get; init; }
    public IReadOnlyList<string> Roles { get; init; } = [];

    public static Task<CreateEntityRequest> FromBodyAsync(HttpRequest req, CancellationToken ct) =>
        RequestBody.ReadAsync<CreateEntityRequest>(req, ct);

    public EntityDocument ToDocument(string id) => new()
    {
        Id = id,
        PartitionKey = id,
        Name = Name.Trim(),
        Phone = Phone,
        Address = Address,
        Roles = Roles.Distinct().ToList(),
        Active = true,
    };
}
