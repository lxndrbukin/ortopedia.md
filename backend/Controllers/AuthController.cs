using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Ortopedia.Api.Data;
using Ortopedia.Api.Dtos;
using Ortopedia.Api.Models;
using System.Security.Claims;
using System.Text;
using Microsoft.IdentityModel.JsonWebTokens;
using Microsoft.IdentityModel.Tokens;

namespace Ortopedia.Api.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly IConfiguration _config;

    public AuthController(AppDbContext db, IConfiguration config)
    {
        _db = db;
        _config = config;
    }

    [HttpPost("register")]
    public async Task<ActionResult> RegisterAsync(CreateUserDto dto)
    {
        var cleanEmail = dto.Email.Trim().ToLower();

        if (await _db.Users.AnyAsync(u => u.Email == cleanEmail))
        {
            return Conflict("Email already in use");
        }

        var hasher = new PasswordHasher<User>();

        var user = new User
        {
            Email = cleanEmail
        };

        user.PasswordHash = hasher.HashPassword(user, dto.Password);

        _db.Users.Add(user);
        await _db.SaveChangesAsync();

        var token = CreateToken(user);

        return Ok(new { token });
    }

    [HttpPost("login")]
    public async Task<ActionResult> LoginAsync(LoginDto dto)
    {
        var cleanEmail = dto.Email.Trim().ToLower();

        var user = await _db.Users
                            .Where(u => u.Email == cleanEmail)
                            .FirstOrDefaultAsync();

        if (user == null) return Unauthorized("Wrong email or password");

        var hasher = new PasswordHasher<User>();

        var result = hasher.VerifyHashedPassword(user, user.PasswordHash, dto.Password);

        if (result == PasswordVerificationResult.Failed)
        {
            return Unauthorized("Wrong email or password");
        }

        var token = CreateToken(user);

        return Ok(new { token });
    }

    private string CreateToken(User user)
    {
        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_config["Jwt:Key"]!));

        var descriptor = new SecurityTokenDescriptor
        {
            Subject = new ClaimsIdentity(
            [
                new Claim(ClaimTypes.Email, user.Email),
                new Claim(ClaimTypes.Role, user.Role),
            ]),
            Expires = DateTime.UtcNow.AddHours(24 * 7),
            SigningCredentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256),
        };

        var token = new JsonWebTokenHandler().CreateToken(descriptor);

        return token;
    }
}