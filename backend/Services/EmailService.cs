using System;
using System.Net;
using System.Net.Mail;
using System.Threading.Tasks;
using Microsoft.Extensions.Configuration;

namespace FYPPrototype.Services
{
    public interface IEmailService
    {
        Task SendPasswordResetEmailAsync(string email, string token);
    }

    public class EmailService : IEmailService
    {
        private readonly IConfiguration _configuration;

        public EmailService(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        public async Task SendPasswordResetEmailAsync(string email, string token)
        {
            try
            {
                var smtpServer = _configuration["EmailSettings:SmtpServer"];
                var smtpPort = int.Parse(_configuration["EmailSettings:SmtpPort"]);
                var senderEmail = _configuration["EmailSettings:SenderEmail"];
                var senderPassword = _configuration["EmailSettings:SenderPassword"];
                var enableSsl = bool.Parse(_configuration["EmailSettings:EnableSsl"]);

                var resetLink = $"http://localhost:3000/reset-password?email={email}&token={token}";

                var message = new MailMessage
                {
                    From = new MailAddress(senderEmail),
                    Subject = "Password Reset Request",
                    Body = $@"
                        <h2>Password Reset Request</h2>
                        <p>You have requested to reset your password. Click the link below to reset it:</p>
                        <p><a href='{resetLink}'>Reset Password</a></p>
                        <p>If you didn't request this, please ignore this email.</p>
                        <p>This link will expire in 1 hour.</p>
                    ",
                    IsBodyHtml = true
                };

                message.To.Add(email);

                using (var client = new SmtpClient(smtpServer, smtpPort))
                {
                    client.EnableSsl = enableSsl;
                    client.Credentials = new NetworkCredential(senderEmail, senderPassword);
                    await client.SendMailAsync(message);
                }
            }
            catch (Exception ex)
            {
                // Log the error (implement logging as needed)
                Console.WriteLine($"Email sending failed: {ex.Message}");
                throw;
            }
        }
    }
}