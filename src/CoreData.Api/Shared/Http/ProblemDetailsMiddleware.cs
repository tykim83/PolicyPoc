using System.Diagnostics;
using FluentValidation.Results;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Azure.Functions.Worker.Middleware;
using Microsoft.Extensions.Logging;

namespace CoreData.Api.Shared.Http;

// Every error leaves the API as ProblemDetails:
// an unreadable body becomes a 400 for that field, anything unexpected a 500 with a traceId.
public sealed class ProblemDetailsMiddleware : IFunctionsWorkerMiddleware
{
    public async Task Invoke(FunctionContext context, FunctionExecutionDelegate next)
    {
        try
        {
            await next(context);
        }
        catch (Exception e) when (Unwrap(e) is InvalidBodyException body)
        {
            var errors = new ValidationResult([new ValidationFailure(body.Field, body.Message)]);
            context.GetInvocationResult().Value = errors.ToBadRequest();
        }
        catch (Exception e)
        {
            context.GetLogger<ProblemDetailsMiddleware>().LogError(e, "Unhandled error in {Function}", context.FunctionDefinition.Name);
            context.GetInvocationResult().Value = Problems.ServerError(Activity.Current?.TraceId.ToString());
        }
    }

    // The worker can wrap the function's exception; look at the original one.
    private static Exception Unwrap(Exception e) => e is AggregateException { InnerException: { } inner } ? inner : e;
}
