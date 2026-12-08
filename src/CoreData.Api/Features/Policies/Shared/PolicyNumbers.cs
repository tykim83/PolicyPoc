using CoreData.Api.Shared.Cosmos;

namespace CoreData.Api.Features.Policies.Shared;

// Policy numbers are unique across all clients, case-insensitive. Checked with a query before saving.
// Two saves of the same new number at the same moment could both pass: fine for now, see README.
public static class PolicyNumbers
{
    // True when a policy other than `policyId` already has this number.
    public static async Task<bool> IsPolicyNumberTakenAsync(this CosmosContainers cosmos, string policyNumber, string policyId, CancellationToken ct)
    {
        var number = policyNumber.Trim();
        var sameNumber = await cosmos.Policy.GetItemLinqQueryable<PolicyDocument>()
            .Where(p => p.Type == PolicyDocument.DocumentType && p.Id != policyId)
            .Where(p => p.PolicyNumber.Equals(number, StringComparison.OrdinalIgnoreCase))
            .ToListAsync(ct);

        return sameNumber.Count > 0;
    }
}
