var builder = DistributedApplication.CreateBuilder(args);

// Cosmos vNext emulator (Linux). Persistent so data and the image survive restarts.
// Data Explorer is on the emulator's "data-explorer" endpoint in the Aspire dashboard.
var cosmos = builder.AddAzureCosmosDB("cosmos")
    .RunAsEmulator(emulator => emulator
        .WithDataExplorer()
        .WithLifetime(ContainerLifetime.Persistent));

var database = cosmos.AddCosmosDatabase("core-data");
var policy = database.AddContainer("policy", "/partitionKey");
var client = database.AddContainer("client", "/partitionKey");
var entity = database.AddContainer("entity", "/partitionKey");

// Function App: all areas (policy now; client, entity, metadata later).
var api = builder.AddAzureFunctionsProject<Projects.CoreData_Api>("api")
    .WithReference(cosmos)
    .WithEnvironment("Cosmos__Seed", "true")
    .WaitFor(policy)
    .WaitFor(client)
    .WaitFor(entity);

// React app (Vite). Calls /api/*, proxied by Vite to the Function App.
builder.AddViteApp("web", "../core-data-web")
    .WithReference(api)
    .WaitFor(api)
    .WithExternalHttpEndpoints();

builder.Build().Run();
