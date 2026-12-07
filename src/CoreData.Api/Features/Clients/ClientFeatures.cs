using CoreData.Api.Features.Clients.GetClients;
using Microsoft.Extensions.DependencyInjection;

namespace CoreData.Api.Features.Clients;

// Registers every Clients feature. Add one line per new feature.
public static class ClientFeatures
{
    public static IServiceCollection AddClientFeatures(this IServiceCollection services)
    {
        services.AddScoped<GetClientsHandler>();

        return services;
    }
}
