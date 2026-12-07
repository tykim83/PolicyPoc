namespace CoreData.Api.Features.Policies.GetPolicyById;

public sealed record GetPolicyByIdRequest
{
    public required string Id { get; init; }

    public static GetPolicyByIdRequest FromRoute(string id) => new() { Id = id };
}
