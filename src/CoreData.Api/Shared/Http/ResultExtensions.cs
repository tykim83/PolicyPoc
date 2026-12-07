using CoreData.Api.Shared;
using FluentValidation.Results;
using Microsoft.AspNetCore.Mvc;

namespace CoreData.Api.Shared.Http;

public static class ResultExtensions
{
    public static IActionResult ToActionResult<T>(this Result<T> result, Func<T, IActionResult> onSuccess) => result.Failure switch
    {
        Failure.None => onSuccess(result.Value!),
        Failure.NotFound => Problems.NotFound(),
        Failure.PreconditionFailed => Problems.PreconditionFailed(),
        Failure.Conflict => new ConflictObjectResult(new ValidationResult(result.Errors).ToProblemDetails()),
        _ => new ValidationResult(result.Errors).ToBadRequest(),
    };
}
