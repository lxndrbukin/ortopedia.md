using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Mvc;
using Ortopedia.Api.Data;
using Ortopedia.Api.Dtos;

namespace Ortopedia.Api.Controllers;

[ApiController]
[Route("api/categories")]
public class CategoriesController : ControllerBase
{
    private readonly AppDbContext _db;

    public CategoriesController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<List<CategoryDto>> GetAllAsync(string lang = "ro")
    {
        return await _db.Categories
            .Select(c => new CategoryDto
            {
                Id = c.Id,
                Slug = c.Slug,
                Name = c.Translations
                        .Where(t => t.Language == lang)
                        .Select(t => t.Name)
                        .FirstOrDefault()
                        ?? ""
            })
            .ToListAsync();
    }
}