using FYPPrototype.Models;
using System.Threading.Tasks;

namespace FYPPrototype.Services
{
    public interface IUserService
    {
        Task<User> RegisterUserAsync(RegisterModel model);
        Task<User> AuthenticateUserAsync(LoginModel model);
        Task<bool> EmailExistsAsync(string email);
        Task<User> GetUserByEmailAsync(string email);
        Task<bool> GeneratePasswordResetTokenAsync(string email);
        Task<bool> ResetPasswordAsync(ResetPasswordModel model);
    }
}