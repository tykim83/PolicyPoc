using System.Text.Json;
using FluentValidation.Results;
using Microsoft.AspNetCore.Mvc;

namespace CoreData.Api.Shared.Http;

public static class ValidationExtensions
{
    // 400 with the standard ProblemDetails shape: { title, status, errors: { field: [messages] } }
    public static IActionResult ToBadRequest(this ValidationResult result) =>
        new BadRequestObjectResult(result.ToProblemDetails());

    // Field names are camelCase to match the JSON, e.g. "drivers[0].lastName".
    public static ValidationProblemDetails ToProblemDetails(this ValidationResult result)
    {
        var errors = result.Errors
            .GroupBy(e => ToCamelCasePath(e.PropertyName))
            .ToDictionary(g => g.Key, g => g.Select(e => e.ErrorMessage).ToArray());

        return new ValidationProblemDetails(errors);
    }

    private static string ToCamelCasePath(string path) =>
        string.Join('.', path.Split('.').Select(JsonNamingPolicy.CamelCase.ConvertName));
}
