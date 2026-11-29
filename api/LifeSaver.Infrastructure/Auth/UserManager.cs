using LifeSaver.Application.Auth;
using Microsoft.AspNetCore.Identity;

namespace LifeSaver.Infrastructure.Auth;

public class UserManager : IUserManager
{
    private readonly UserManager<IdentityUser> _userManager;

    public UserManager(UserManager<IdentityUser> userManager)
    {
        _userManager = userManager;
    }

    public async Task<LoginResult> ValidateCredentialsAsync(string email, string password, CancellationToken cancellationToken = default)
    {
        var user = await _userManager.FindByEmailAsync(email);
        if (user == null)
            return LoginResult.Failure();


        var passwordValid = await _userManager.CheckPasswordAsync(user, password);
        if (!passwordValid)
            return LoginResult.Failure();

        return LoginResult.Success(user.Id);
    }

    public async Task<RegisterResult> CreateUserAsync(string email, string password, CancellationToken cancellationToken = default)
    {
        var user = new IdentityUser { UserName = email, Email = email };
        var result = await _userManager.CreateAsync(user, password);

        return result.Succeeded
            ? RegisterResult.Success(user.Id)
            : RegisterResult.Failure(result.Errors.Select(e => new AuthError(e.Code, e.Description)).ToList());
    }
}
