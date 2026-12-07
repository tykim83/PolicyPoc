using Microsoft.Azure.Functions.Worker.Builder;
using Microsoft.Azure.Functions.Worker.OpenTelemetry;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using CoreData.Api.Features.Clients;
using CoreData.Api.Features.Entities;
using CoreData.Api.Features.Policies;
using CoreData.Api.Shared.Cosmos;
using CoreData.Api.Shared.Http;

var builder = FunctionsApplication.CreateBuilder(args);

builder.AddServiceDefaults();
builder.ConfigureFunctionsWebApplication();
builder.UseMiddleware<ProblemDetailsMiddleware>();
builder.Services.AddOpenTelemetry().UseFunctionsWorkerDefaults();

builder.AddCosmos();
builder.Services.AddSingleton(TimeProvider.System);

builder.Services.AddPolicyFeatures();
builder.Services.AddClientFeatures();
builder.Services.AddEntityFeatures();

builder.Build().Run();
