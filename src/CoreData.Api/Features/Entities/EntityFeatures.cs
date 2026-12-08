using CoreData.Api.Features.Entities.CreateEntity;
using CoreData.Api.Features.Entities.GetEntities;
using CoreData.Api.Features.Entities.GetEntityById;
using CoreData.Api.Features.Entities.Shared;
using CoreData.Api.Features.Entities.UpdateEntity;
using FluentValidation;
using Microsoft.Extensions.DependencyInjection;

namespace CoreData.Api.Features.Entities;

// Registers every Entities feature. Add one line per new feature.
public static class EntityFeatures
{
    public static IServiceCollection AddEntityFeatures(this IServiceCollection services)
    {
        services.AddScoped<GetEntitiesHandler>();
        services.AddScoped<IValidator<GetEntitiesRequest>, GetEntitiesValidator>();

        services.AddScoped<GetEntityByIdHandler>();
        services.AddScoped<IValidator<GetEntityByIdRequest>, GetEntityByIdValidator>();

        // Create and Update share one request and validator.
        services.AddScoped<IValidator<EntityFormRequest>, EntityFormRequestValidator>();
        services.AddScoped<CreateEntityHandler>();
        services.AddScoped<UpdateEntityHandler>();

        return services;
    }
}
