namespace CoreData.Api.Features.Entities.GetEntityById;

public sealed record GetEntityByIdRequest
{
    public required string Id { get; init; }

    public static GetEntityByIdRequest FromRoute(string id) => new() { Id = id };
}
