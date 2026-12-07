using System.Text.Json.Nodes;
using Microsoft.Azure.Cosmos;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;

namespace CoreData.Api.Shared.Cosmos;

// Upserts seed/<container>/*.json into the matching container on startup.
// Upsert means restarting is safe: documents are overwritten, not duplicated.
public sealed class CosmosSeeder(CosmosContainers containers, ILogger<CosmosSeeder> logger) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken ct)
    {
        var seedRoot = Path.Combine(AppContext.BaseDirectory, "seed");

        foreach (var folder in Directory.GetDirectories(seedRoot))
        {
            var container = containers.ByName(Path.GetFileName(folder));

            foreach (var file in Directory.GetFiles(folder, "*.json"))
            {
                var json = await File.ReadAllTextAsync(file, ct);
                var partitionKey = JsonNode.Parse(json)!["partitionKey"]!.GetValue<string>();

                using var stream = new MemoryStream(System.Text.Encoding.UTF8.GetBytes(json));
                using var response = await container.UpsertItemStreamAsync(stream, new PartitionKey(partitionKey), cancellationToken: ct);
                response.EnsureSuccessStatusCode();
            }

            logger.LogInformation("Seeded container {Container}", container.Id);
        }
    }
}
