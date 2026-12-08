using CoreData.Api.Features.Policies.Shared;
using CoreData.Api.Shared;
using CoreData.Api.Shared.Cosmos;
using Microsoft.Azure.Cosmos;

namespace CoreData.Api.Features.Policies.UpdatePolicy;

public sealed class UpdatePolicyHandler(CosmosContainers cosmos, PolicyReferenceResolver resolver, TimeProvider time)
{
    public async Task<Result<UpdatePolicyResponse>> HandleAsync(string id, PolicyFormRequest request, CancellationToken ct)
    {
        // Cross-partition lookup: the route has the id but not the client id.
        var existing = (await cosmos.Policy.GetItemLinqQueryable<PolicyDocument>()
            .Where(p => p.Type == PolicyDocument.DocumentType && p.Id == id)
            .ToListAsync(ct)).SingleOrDefault();

        if (existing is null) return Result<UpdatePolicyResponse>.NotFound();

        // The client is the partition key, so it cannot change on edit.
        if (request.ClientId != existing.Client.ClientId)
            return Result<UpdatePolicyResponse>.Invalid([new("clientId", "The client of a policy cannot be changed")]);

        var (references, errors) = await resolver.ResolveAsync(request, ct);
        if (references is null) return Result<UpdatePolicyResponse>.Invalid(errors);

        var document = request.ToDocument(existing.Id, references) with { CreatedAt = existing.CreatedAt, UpdatedAt = time.GetUtcNow() };

        var numberChanged = !PolicyNumbers.IsSameNumber(existing.PolicyNumber, document.PolicyNumber);
        if (numberChanged && !await cosmos.TryReservePolicyNumberAsync(document.PolicyNumber, document.Id, ct))
            return Result<UpdatePolicyResponse>.Conflict("policyNumber", "Policy number already exists");

        try
        {
            // Last save wins for now (no ETag / If-Match yet, see README).
            await cosmos.Policy.ReplaceItemAsync(document, document.Id, new PartitionKey(document.PartitionKey), cancellationToken: ct);
        }
        catch
        {
            if (numberChanged) await cosmos.ReleasePolicyNumberAsync(document.PolicyNumber, CancellationToken.None);
            throw;
        }

        if (numberChanged) await cosmos.ReleasePolicyNumberAsync(existing.PolicyNumber, ct);

        return Result<UpdatePolicyResponse>.Ok(UpdatePolicyResponse.FromDocument(document));
    }
}
