using System.Text.Json;
using Microsoft.AspNetCore.Http;

namespace CoreData.Api.Shared.Http;

public static class RequestBody
{
    // Reads the JSON body. A missing or unreadable body throws InvalidBodyException,
    // which ProblemDetailsMiddleware turns into a 400 naming the bad field.
    public static async Task<T> ReadAsync<T>(HttpRequest request, CancellationToken ct) where T : class
    {
        try
        {
            return await request.ReadFromJsonAsync<T>(ct) ?? throw new InvalidBodyException("body", "Body is required");
        }
        catch (JsonException e) when (e.Path is null or "$")
        {
            throw new InvalidBodyException("body", "Body must be valid JSON");
        }
        catch (JsonException e)
        {
            // "$.drivers[0].startDate" -> "drivers[0].startDate"
            throw new InvalidBodyException(e.Path!.TrimStart('$', '.'), "Value is not valid");
        }
        catch (InvalidOperationException)
        {
            throw new InvalidBodyException("body", "Content-Type must be application/json");
        }
    }
}

public sealed class InvalidBodyException(string field, string message) : Exception(message)
{
    public string Field { get; } = field;
}
