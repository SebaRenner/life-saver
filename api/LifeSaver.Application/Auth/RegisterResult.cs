namespace LifeSaver.Application.Auth;

public record RegisterResult
{
    public bool Succeeded { get; init; }

    public string? UserId { get; init; }

    public IReadOnlyList<AuthError> Errors { get; init; } = [];

    public static RegisterResult Success(string userId) =>
        new() { Succeeded = true, UserId = userId };

    public static RegisterResult Failure(IReadOnlyList<AuthError> errors) =>
        new () { Succeeded = false, Errors = errors };
}
