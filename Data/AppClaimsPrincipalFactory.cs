using System.Security.Claims;
using cse325_team_07.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Options;

namespace cse325_team_07.Data;

// Adds the user's first name to the sign-in cookie as a GivenName claim,
// so the header can say "Hello, Prosper!" without a database query per page.
public class AppClaimsPrincipalFactory(
    UserManager<ApplicationUser> userManager,
    IOptions<IdentityOptions> optionsAccessor)
    : UserClaimsPrincipalFactory<ApplicationUser>(userManager, optionsAccessor)
{
    protected override async Task<ClaimsIdentity> GenerateClaimsAsync(ApplicationUser user)
    {
        var identity = await base.GenerateClaimsAsync(user);
        if (!string.IsNullOrWhiteSpace(user.FirstName))
        {
            identity.AddClaim(new Claim(ClaimTypes.GivenName, user.FirstName));
        }
        return identity;
    }
}
