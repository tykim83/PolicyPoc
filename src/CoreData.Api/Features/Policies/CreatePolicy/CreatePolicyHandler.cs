using CoreData.Api.Features.Policies.Shared;
using CoreData.Api.Shared;
using CoreData.Api.Shared.Cosmos;
using Microsoft.Azure.Cosmos;

namespace CoreData.Api.Features.Policies.CreatePolicy;

public sealed class CreatePolicyHandler(CosmosContainers cosmos, PolicyReferenceResolver resolver, TimeProvider time)
{
    public async Task<Result<CreatePolicyResponse>> HandleAsync(CreatePolicyRequest request, CancellationToken ct)
    {
        var (references, errors) = await resolver.ResolveAsync(request, ct);
        if (references is null) return Result<CreatePolicyResponse>.Invalid(errors);

        var now = time.GetUtcNow();
        var document = request.ToDocument(Guid.NewGuid().ToString(), references) with { CreatedAt = now, UpdatedAt = now };

        if (!await cosmos.TryReservePolicyNumberAsync(document.PolicyNumber, document.Id, ct))
            return Result<CreatePolicyResponse>.Conflict("policyNumber", "Policy number already exists");

        try
        {
            var saved = await cosmos.Policy.CreateItemAsync(document, new PartitionKey(document.PartitionKey), cancellationToken: ct);
            return Result<CreatePolicyResponse>.Ok(CreatePolicyResponse.FromDocument(document, saved.ETag));
        }
        catch
        {
            await cosmos.ReleasePolicyNumberAsync(document.PolicyNumber, CancellationToken.None);
            throw;
        }
    }
}
