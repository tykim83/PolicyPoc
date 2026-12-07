using Microsoft.Azure.Cosmos;

namespace CoreData.Api.Shared.Cosmos;

// One place that knows the database and container names.
public sealed class CosmosContainers(CosmosClient client)
{
    public const string DatabaseName = "core-data";

    public Container Policy { get; } = client.GetContainer(DatabaseName, "policy");
    public Container Client { get; } = client.GetContainer(DatabaseName, "client");
    public Container Entity { get; } = client.GetContainer(DatabaseName, "entity");

    public Container ByName(string name) => client.GetContainer(DatabaseName, name);
}
