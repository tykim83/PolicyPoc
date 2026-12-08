using CoreData.Api.Features.Policies.CreatePolicy;
using CoreData.Api.Features.Policies.GetPolicies;
using CoreData.Api.Features.Policies.GetPolicyById;
using CoreData.Api.Features.Policies.Shared;
using CoreData.Api.Features.Policies.UpdatePolicy;
using FluentValidation;
using Microsoft.Extensions.DependencyInjection;

namespace CoreData.Api.Features.Policies;

// Registers every Policies feature. Add one line per new feature.
public static class PolicyFeatures
{
    public static IServiceCollection AddPolicyFeatures(this IServiceCollection services)
    {
        services.AddScoped<GetPoliciesHandler>();
        services.AddScoped<IValidator<GetPoliciesRequest>, GetPoliciesValidator>();

        services.AddScoped<GetPolicyByIdHandler>();
        services.AddScoped<IValidator<GetPolicyByIdRequest>, GetPolicyByIdValidator>();

        services.AddScoped<CreatePolicyHandler>();
        services.AddScoped<UpdatePolicyHandler>();

        // Shared by Create and Update: both take the same body
        services.AddScoped<IValidator<PolicyFormRequest>, PolicyFormRequestValidator>();
        services.AddScoped<PolicyReferenceResolver>();

        return services;
    }
}
