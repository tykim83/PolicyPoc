using Microsoft.AspNetCore.Http;

namespace CoreData.Api.Features.Entities.GetEntities;

public sealed record GetEntitiesRequest
{
    public string? Role { get; init; }

    public static GetEntitiesRequest FromQuery(IQueryCollection query) => new()
    {
        Role = string.IsNullOrWhiteSpace(query["role"]) ? null : query["role"].ToString().Trim(),
    };
}
