using System.Text.Json;
using Microsoft.Azure.Cosmos;
using Microsoft.Azure.Cosmos.Linq;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;

namespace CoreData.Api.Shared.Cosmos;

public static class CosmosExtensions
{
    public static IHostApplicationBuilder AddCosmos(this IHostApplicationBuilder builder)
    {
        // "cosmos" is the connection name given by the AppHost.
        builder.AddAzureCosmosClient("cosmos", configureClientOptions: options =>
        {
            // camelCase JSON, same as the documents and the HTTP responses.
            options.UseSystemTextJsonSerializerWithOptions = new JsonSerializerOptions(JsonSerializerDefaults.Web);
        });

        builder.Services.AddSingleton<CosmosContainers>();

        if (builder.Configuration.GetValue<bool>("Cosmos:Seed"))
        {
            builder.Services.AddHostedService<CosmosSeeder>();
        }

        return builder;
    }

    // Point read by id + partition key; null when the document does not exist.
    public static async Task<T?> TryReadAsync<T>(this Container container, string id, string partitionKey, CancellationToken ct)
        where T : class
    {
        try
        {
            var response = await container.ReadItemAsync<T>(id, new PartitionKey(partitionKey), cancellationToken: ct);
            return response.Resource;
        }
        catch (CosmosException e) when (e.StatusCode == System.Net.HttpStatusCode.NotFound)
        {
            return null;
        }
    }

    public static async Task<List<T>> ToListAsync<T>(this IQueryable<T> query, CancellationToken ct)
    {
        var results = new List<T>();
        using var iterator = query.ToFeedIterator();

        while (iterator.HasMoreResults)
        {
            results.AddRange(await iterator.ReadNextAsync(ct));
        }

        return results;
    }
}
