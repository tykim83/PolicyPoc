using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace CoreData.Api.Shared.Http;

// Error responses that are not validation errors. All are ProblemDetails (application/problem+json).
public static class Problems
{
    public static ObjectResult NotFound() =>
        Create(StatusCodes.Status404NotFound, "Not found");

    public static ObjectResult ServerError(string? traceId)
    {
        var result = Create(StatusCodes.Status500InternalServerError, "Something went wrong", "Quote the traceId when reporting this.");
        ((ProblemDetails)result.Value!).Extensions["traceId"] = traceId;
        return result;
    }

    public static ObjectResult Create(int status, string title, string? detail = null) =>
        new(new ProblemDetails { Status = status, Title = title, Detail = detail }) { StatusCode = status };
}
