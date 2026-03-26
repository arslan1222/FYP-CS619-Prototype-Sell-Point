using Microsoft.AspNetCore.Mvc;
using FYPPrototype.Services;
using System.Threading.Tasks;
// using Microsoft.AspNetCore.Authorization; // Comment this out temporarily

namespace FYPPrototype.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    // [Authorize] // Comment this out temporarily for testing
    public class UserController : ControllerBase
    {
        private readonly IUserService _userService;

        public UserController(IUserService userService)
        {
            _userService = userService;
        }

        [HttpGet("profile/{email}")]
        public async Task<IActionResult> GetProfile(string email)
        {
            try
            {
                Console.WriteLine($"Fetching profile for email: {email}");
                
                var user = await _userService.GetUserByEmailAsync(email);
                if (user == null)
                {
                    Console.WriteLine("User not found");
                    return NotFound(new { message = "User not found" });
                }

                Console.WriteLine($"User found: {user.Email}");
                
                return Ok(new
                {
                    user.Id,
                    user.FirstName,
                    user.LastName,
                    user.Email,
                    user.PhoneNumber,
                    user.DateOfBirth,
                    user.Address,
                    user.City,
                    user.State,
                    user.Country,
                    user.PostalCode,
                    user.FullName,
                    user.CreatedAt,
                    user.UpdatedAt
                });
            }
            catch (System.Exception ex)
            {
                Console.WriteLine($"Error in GetProfile: {ex.Message}");
                Console.WriteLine($"Stack trace: {ex.StackTrace}");
                return StatusCode(500, new { message = "An error occurred", error = ex.Message });
            }
        }
    }
}