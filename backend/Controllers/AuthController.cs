using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Ortopedia.Api.Data;
using Ortopedia.Api.Dtos;
using Ortopedia.Api.Models;

namespace Ortopedia.Api.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{
    private readonly AppDbContext _db;

    public AuthController(AppDbContext db)
    {
        _db = db;
    }

    [HttpPost("register")]
    public async Task<ActionResult<UserDto>> RegisterAsync(CreateUserDto dto)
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

        return new UserDto
        {
            Id = user.Id,
            Email = user.Email,
            Role = user.Role
        };
    }
}