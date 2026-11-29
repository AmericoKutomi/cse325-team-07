using System.ComponentModel.DataAnnotations;

namespace cse325_team_07.Models;

public class Goal
{
    public int Id { get; set; }

    [Required]
    [StringLength(100)]
    public string Title { get; set; } = string.Empty;

    [StringLength(500)]
    public string? Description { get; set; }

    public DateTime? TargetDate { get; set; }

    // Foreign key
    public string UserId { get; set; } = string.Empty;

    // Navigation property
    public ApplicationUser? User { get; set; }
}