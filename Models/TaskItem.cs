using System.ComponentModel.DataAnnotations;

namespace cse325_team_07.Models;

public class TaskItem
{
    public int Id { get; set; }

    [Required]
    [StringLength(100)]
    public string Title { get; set; } = string.Empty;

    [StringLength(500)]
    public string? Description { get; set; }

    public DateTime? DueDate { get; set; }

    public TaskPriority Priority { get; set; } = TaskPriority.Medium;

    public bool IsCompleted { get; set; }

    // Foreign key
    public int GoalId { get; set; }

    // Navigation property
    public Goal? Goal { get; set; }
}