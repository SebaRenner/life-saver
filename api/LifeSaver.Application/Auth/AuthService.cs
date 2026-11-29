using LifeSaver.Domain.UserProfiles;

namespace LifeSaver.Application.Auth;

public class AuthService : IAuthService
{
    private readonly ITransactionRunner _transactionRunner;
    private readonly IUserProfileRepository _userProfileRepository;
    private readonly IUserManager _userManager;

    public AuthService(
        ITransactionRunner transactionRunner,
        IUserProfileRepository userProfileRepository,
        IUserManager userManager)
    {
        _transactionRunner = transactionRunner;
        _userProfileRepository = userProfileRepository;
        _userManager = userManager;
    }

    public Task<LoginResult> LoginAsync(string email, string password, CancellationToken cancellationToken = default)
    {
        return _userManager.ValidateCredentialsAsync(email, password, cancellationToken);
    }

    public Task<RegisterResult> RegisterAsync(string email, string password, CancellationToken cancellationToken = default)
    {
        return _transactionRunner.ExecuteAsync(async () =>
        {
            var result = await _userManager.CreateUserAsync(email, password);

            if (!result.Succeeded)
                return result;

            var profile = new UserProfile { UserId = result.UserId! };
            await _userProfileRepository.SaveAsync(profile, cancellationToken);

            return result;
        }, cancellationToken);
    }
}
