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
using Microsoft.AspNetCore.Authorization;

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

    [Authorize(Roles = "admin")]
    [HttpGet("users")]
    public async Task<ActionResult<List<UserDto>>> GetAllAsync()
    {
        return await _db.Users.OrderBy(u => u.Id)
                            .Select(u => new UserDto
                            {
                                Id = u.Id,
                                Email = u.Email,
                                Role = u.Role
                            })
                            .ToListAsync();
    }

    [Authorize]
    [HttpGet("me")]
    public async Task<ActionResult<UserDto>> GetMeAsync()
    {
        var email = User.FindFirstValue(ClaimTypes.Email);

        var user = await _db.Users
                            .Where(u => u.Email == email)
                            .FirstOrDefaultAsync();

        if (user == null) return NotFound();

        return new UserDto
        {
            Id = user.Id,
            Email = user.Email,
            Role = user.Role
        };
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

    [Authorize(Roles = "admin")]
    [HttpDelete("users/{id}")]
    public async Task<ActionResult> DeleteUserAsync(int id)
    {
        var user = await _db.Users.FindAsync(id);

        if (user == null) return NotFound();

        if (user.Email == User.FindFirstValue(ClaimTypes.Email))
        {
            return BadRequest("You can't delete your own account");
        }

        _db.Users.Remove(user);
        await _db.SaveChangesAsync();

        return NoContent();
    }

    [Authorize(Roles = "admin")]
    [HttpPut("users/{id}/role")]
    public async Task<ActionResult<UserDto>> UpdateUserRoleAsync(int id, UpdateRoleDto dto)
    {
        var user = await _db.Users.FindAsync(id);

        if (user == null) return NotFound();

        if (user.Email == User.FindFirstValue(ClaimTypes.Email))
        {
            return BadRequest("You can't change your own role");
        }

        user.Role = dto.Role;

        await _db.SaveChangesAsync();

        return new UserDto
        {
            Id = user.Id,
            Email = user.Email,
            Role = user.Role
        };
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