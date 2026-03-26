using Microsoft.AspNetCore.Mvc;
using FYPPrototype.Models;
using FYPPrototype.Services;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Cors;

namespace FYPPrototype.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [EnableCors("AllowReactApp")]
    public class AuthController : ControllerBase
    {
        private readonly IUserService _userService;

        public AuthController(IUserService userService)
        {
            _userService = userService;
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterModel model)
        {
            try
            {
                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                // Check if email already exists
                if (await _userService.EmailExistsAsync(model.Email))
                    return BadRequest(new { message = "Email already exists" });

                var user = await _userService.RegisterUserAsync(model);

                return Ok(new
                {
                    message = "Registration successful",
                    user = new
                    {
                        user.Id,
                        user.FirstName,
                        user.LastName,
                        user.Email
                    }
                });
            }
            catch (System.Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred during registration", error = ex.Message });
            }
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginModel model)
        {
            try
            {
                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                var user = await _userService.AuthenticateUserAsync(model);

                if (user == null)
                    return Unauthorized(new { message = "Invalid email or password" });

                // Return user data (in production, return JWT token)
                return Ok(new
                {
                    message = "Login successful",
                    user = new
                    {
                        user.Id,
                        user.FirstName,
                        user.LastName,
                        user.Email,
                        user.FullName
                    }
                });
            }
            catch (System.Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred during login", error = ex.Message });
            }
        }

        [HttpPost("forgot-password")]
        public async Task<IActionResult> ForgotPassword([FromBody] ForgotPasswordModel model)
        {
            try
            {
                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                var result = await _userService.GeneratePasswordResetTokenAsync(model.Email);

                // Always return success to prevent email enumeration
                return Ok(new { message = "If your email exists in our system, you will receive a password reset link." });
            }
            catch (System.Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred", error = ex.Message });
            }
        }

        [HttpPost("reset-password")]
        public async Task<IActionResult> ResetPassword([FromBody] ResetPasswordModel model)
        {
            try
            {
                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                var result = await _userService.ResetPasswordAsync(model);

                if (!result)
                    return BadRequest(new { message = "Invalid or expired reset token" });

                return Ok(new { message = "Password reset successful" });
            }
            catch (System.Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred", error = ex.Message });
            }
        }

        [HttpGet("check-email/{email}")]
        public async Task<IActionResult> CheckEmail(string email)
        {
            try
            {
                var exists = await _userService.EmailExistsAsync(email);
                return Ok(new { exists });
            }
            catch (System.Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred", error = ex.Message });
            }
        }
    }
}