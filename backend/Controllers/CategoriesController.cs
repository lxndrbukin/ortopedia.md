using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Mvc;
using Ortopedia.Api.Models;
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

    [HttpGet("{id}")]
    public async Task<ActionResult<CategoryDto>> GetByIdAsync(int id, string lang = "ro")
    {
        IQueryable<Category> query = _db.Categories.Where(c => c.Id == id);
        var category = await query.Select(c => new CategoryDto
        {
            Id = c.Id,
            Slug = c.Slug,
            Name = c.Translations
                    .Where(t => t.Language == lang)
                    .Select(t => t.Name)
                    .FirstOrDefault()
                    ?? ""

        })
                .FirstOrDefaultAsync();

        if (category == null)
        {
            return NotFound();
        }

        return category;
    }

    [HttpPost]
    public async Task<ActionResult<CategoryDto>> CreateAsync(CreateCategoryDto dto, string lang = "ro")
    {
        var category = new Category
        {
            Slug = dto.Slug
        };

        foreach (var t in dto.Translations)
        {
            var translation = new CategoryTranslation(t.Language)
            {
                Name = t.Name,
            };

            category.Translations.Add(translation);
        }

        _db.Categories.Add(category);
        await _db.SaveChangesAsync();

        var result = new CategoryDto()
        {
            Id = category.Id,
            Slug = category.Slug,
            Name = category.Translations
                            .Where(t => t.Language == lang)
                            .Select(t => t.Name)
                            .FirstOrDefault()
                            ?? ""
        };

        return Created($"/api/categories/{category.Id}", result);
    }
}