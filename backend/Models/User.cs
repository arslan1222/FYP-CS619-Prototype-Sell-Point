using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace FYPPrototype.Models
{
    public class User
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int Id { get; set; }

        [Required]
        [StringLength(50)]
        public string FirstName { get; set; } = string.Empty;

        [Required]
        [StringLength(50)]
        public string LastName { get; set; } = string.Empty;

        [Required]
        [EmailAddress]
        [StringLength(100)]
        public string Email { get; set; } = string.Empty;

        [Required]
        public string PasswordHash { get; set; } = string.Empty;

        [Phone]
        [StringLength(20)]
        public string? PhoneNumber { get; set; }  // Changed to nullable

        [DataType(DataType.Date)]
        public DateTime? DateOfBirth { get; set; }

        public string? Address { get; set; }  // Changed to nullable

        [StringLength(50)]
        public string? City { get; set; }  // Changed to nullable

        [StringLength(50)]
        public string? State { get; set; }  // Changed to nullable

        [StringLength(50)]
        public string? Country { get; set; }  // Changed to nullable

        [StringLength(20)]
        public string? PostalCode { get; set; }  // Changed to nullable

        public bool IsActive { get; set; } = true;

        public bool EmailConfirmed { get; set; } = false;

        public string? PasswordResetToken { get; set; }  // Already nullable

        public DateTime? ResetTokenExpiry { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

        public string FullName => $"{FirstName} {LastName}";
    }
}