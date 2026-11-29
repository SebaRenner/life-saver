namespace LifeSaver.Application.Auth;

public interface IUserManager
{
    public Task<LoginResult> ValidateCredentialsAsync(string email, string password, CancellationToken cancellationToken = default);

    public Task<RegisterResult> CreateUserAsync(string email, string password, CancellationToken cancellationToken = default);
}
