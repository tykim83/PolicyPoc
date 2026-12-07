using FluentValidation.Results;

namespace CoreData.Api.Shared;

public enum Failure { None, Invalid, NotFound, Conflict, PreconditionFailed }

// What a handler returns when it can fail for a business reason.
// The Func turns it into an HTTP response with ToActionResult.
public sealed record Result<T>
{
    public T? Value { get; private init; }
    public Failure Failure { get; private init; }
    public IReadOnlyList<ValidationFailure> Errors { get; private init; } = [];

    public static Result<T> Ok(T value) => new() { Value = value };
    public static Result<T> Invalid(IEnumerable<ValidationFailure> errors) => new() { Failure = Failure.Invalid, Errors = errors.ToList() };
    public static Result<T> NotFound() => new() { Failure = Failure.NotFound };
    public static Result<T> Conflict(string field, string message) => new() { Failure = Failure.Conflict, Errors = [new(field, message)] };
    public static Result<T> PreconditionFailed() => new() { Failure = Failure.PreconditionFailed };
}
