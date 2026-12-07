using CoreData.Api.Features.Policies.Shared;
using CoreData.Api.Shared.Cosmos;

namespace CoreData.Api.Features.Policies.GetPolicies;

public sealed class GetPoliciesHandler(CosmosContainers cosmos)
{
    public async Task<GetPoliciesResponse> HandleAsync(GetPoliciesRequest request, CancellationToken ct)
    {
        var query = cosmos.Policy.GetItemLinqQueryable<PolicyDocument>()
            .Where(p => p.Type == PolicyDocument.DocumentType);

        if (request.PolicyType is not null)
            query = query.Where(p => p.PolicyType == request.PolicyType);

        if (request.ClassOfBusiness is not null)
            query = query.Where(p => p.ClassOfBusiness == request.ClassOfBusiness);

        if (request.Search is not null)
            query = query.Where(p => p.PolicyNumber.Contains(request.Search, StringComparison.OrdinalIgnoreCase));

        var documents = await query.OrderBy(p => p.PolicyNumber).ToListAsync(ct);

        return GetPoliciesResponse.FromDocuments(documents);
    }
}
