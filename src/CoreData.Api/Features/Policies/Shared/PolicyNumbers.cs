using System.Net;
using CoreData.Api.Shared.Cosmos;
using Microsoft.Azure.Cosmos;

namespace CoreData.Api.Features.Policies.Shared;

// Policy numbers are unique across all clients. Cosmos unique keys only work inside one partition
// (ours is the client), so each number has a small reservation document whose id is the number.
// Cosmos rejects a second document with the same id, even when two saves arrive at the same time.
public static class PolicyNumbers
{
    private const string ReservationType = "PolicyNumber";
    private const string ReservationPartition = "policy-numbers";

    // False when another policy already holds the number.
    public static async Task<bool> TryReservePolicyNumberAsync(this CosmosContainers cosmos, string policyNumber, string policyId, CancellationToken ct)
    {
        var reservation = new Reservation(ToId(policyNumber), ReservationType, ReservationPartition, policyId);
        try
        {
            await cosmos.Policy.CreateItemAsync(reservation, new PartitionKey(ReservationPartition), cancellationToken: ct);
            return true;
        }
        catch (CosmosException e) when (e.StatusCode == HttpStatusCode.Conflict)
        {
            return false;
        }
    }

    public static async Task ReleasePolicyNumberAsync(this CosmosContainers cosmos, string policyNumber, CancellationToken ct)
    {
        try
        {
            await cosmos.Policy.DeleteItemAsync<Reservation>(ToId(policyNumber), new PartitionKey(ReservationPartition), cancellationToken: ct);
        }
        catch (CosmosException e) when (e.StatusCode == HttpStatusCode.NotFound)
        {
        }
    }

    public static bool IsSameNumber(string a, string b) => ToId(a) == ToId(b);

    // Case-insensitive, and escaped because Cosmos ids cannot contain / \ ? #
    private static string ToId(string policyNumber) => Uri.EscapeDataString(policyNumber.Trim().ToUpperInvariant());

    private sealed record Reservation(string Id, string Type, string PartitionKey, string PolicyId);
}
