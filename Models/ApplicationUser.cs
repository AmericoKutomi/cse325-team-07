using Microsoft.AspNetCore.Identity;

namespace cse325_team_07.Models;

public class ApplicationUser : IdentityUser
{
    public string? FirstName { get; set; }
    public string? LastName { get; set; }
    public DateTime? DateRegistered { get; set; } = DateTime.UtcNow;



}