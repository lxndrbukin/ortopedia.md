using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Ortopedia.Api.Models;
using Ortopedia.Api.Data;
using Ortopedia.Api.Dtos;
using Ortopedia.Api.Services;
using System.ComponentModel.DataAnnotations;

namespace Ortopedia.Api.Controllers;

[ApiController]
[Route("api/categories")]
public class CategoriesController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly IImageStorage _storage;

    public CategoriesController(AppDbContext db, IImageStorage storage)
    {
        _db = db;
        _storage = storage;
    }

    [HttpGet]
    public async Task<List<CategoryDto>> GetAllAsync(string lang = "ro")
    {
        IQueryable<Category> query = _db.Categories.OrderBy(c => c.Order);
        return await ToCategoryDtos(query, lang).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<CategoryDto>> GetByIdAsync(int id, string lang = "ro")
    {
        IQueryable<Category> query = _db.Categories.Where(c => c.Id == id);
        var category = await ToCategoryDtos(query, lang).FirstOrDefaultAsync();

        if (category == null) return NotFound();

        return category;
    }

    [Authorize(Roles = "admin")]
    [HttpGet("{id}/edit")]
    public async Task<ActionResult<CategoryEditDto>> GetForEditAsync(int id)
    {
        var category = await _db.Categories.Where(c => c.Id == id)
                                            .Include(c => c.Translations)
                                            .Include(c => c.Images)
                                            .FirstOrDefaultAsync();

        if (category == null) return NotFound();

        return new CategoryEditDto
        {
            Id = category.Id,
            Slug = category.Slug,
            Order = category.Order,
            Translations = category.Translations
                            .Select(t => new CreateCategoryTranslationDto
                            {
                                Language = t.Language,
                                Name = t.Name
                            })
                            .ToList(),
            Images = category.Images
                            .OrderBy(i => i.Order)
                            .Select(i => new ImageDto
                            {
                                Id = i.Id,
                                ImageUrl = i.ImageUrl
                            })
                            .ToList()
        };

    }

    [Authorize(Roles = "admin")]
    [HttpPost]
    public async Task<ActionResult<CategoryDto>> CreateAsync(CreateCategoryDto dto, string lang = "ro")
    {
        if (await _db.Categories.AnyAsync(c => c.Slug == dto.Slug))
        {
            return Conflict("Slug already in use");
        }

        int nextOrder = 1;

        if (await _db.Categories.AnyAsync())
        {
            nextOrder = await _db.Categories.MaxAsync(c => c.Order) + 1;
        }

        var category = new Category
        {
            Slug = dto.Slug,
            Order = nextOrder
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

    [Authorize(Roles = "admin")]
    [HttpPut("{id}")]
    public async Task<ActionResult<CategoryDto>> UpdateAsync(int id, CreateCategoryDto dto, string lang = "ro")
    {
        var category = await _db.Categories
                                .Include(c => c.Translations)
                                .Where(c => c.Id == id)
                                .FirstOrDefaultAsync();

        if (category == null) return NotFound();

        if (await _db.Categories.AnyAsync(c => c.Slug == dto.Slug && c.Id != id))
        {
            return Conflict("Slug already in use");
        }

        category.Slug = dto.Slug;

        category.Translations.Clear();

        foreach (var t in dto.Translations)
        {
            var translation = new CategoryTranslation(t.Language)
            {
                Name = t.Name
            };

            category.Translations.Add(translation);
        }

        await _db.SaveChangesAsync();

        var result = await ToCategoryDtos(_db.Categories.Where(c => c.Id == id), lang).FirstAsync();

        return result;
    }

    [Authorize(Roles = "admin")]
    [HttpPut("order")]
    public async Task<ActionResult> UpdateOrderAsync(
        ReorderCategoriesDto dto
    )
    {
        var categories = await _db.Categories.ToListAsync();

        if (categories.Count != dto.CategoryIds.Count)
        {
            return BadRequest("The list must contain every category once");
        }

        if (!categories.All(c => dto.CategoryIds.Contains(c.Id)))
        {
            return BadRequest("The list must contain every category once");
        }

        for (int i = 0; i < dto.CategoryIds.Count; i++)
        {
            var category = categories.First(c => c.Id == dto.CategoryIds[i]);
            category.Order = i + 1;
        }

        await _db.SaveChangesAsync();

        return NoContent();
    }

    [Authorize(Roles = "admin")]
    [HttpDelete("{id}")]
    public async Task<ActionResult> DeleteAsync(int id)
    {
        var category = await _db.Categories
                                .Include(c => c.Images)
                                .Where(c => c.Id == id)
                                .FirstOrDefaultAsync();

        if (category == null) return NotFound();

        if (await _db.Products.AnyAsync(p => p.CategoryId == id))
        {
            return Conflict("Category still has products");
        }

        var imageUrls = category.Images.Select(i => i.ImageUrl).ToList();

        _db.Categories.Remove(category);
        await _db.SaveChangesAsync();

        foreach (var url in imageUrls)
        {
            await _storage.DeleteAsync(url);
        }

        return NoContent();
    }

    [Authorize(Roles = "admin")]
    [HttpPost("{id}/images")]
    public async Task<ActionResult<ImageDto>> AddImageAsync(int id, IFormFile file)
    {
        var category = await _db.Categories.FindAsync(id);

        if (category == null) return NotFound();

        List<string> contentTypes = ["image/jpeg", "image/png", "image/webp"];

        if (!contentTypes.Contains(file.ContentType))
        {
            return BadRequest("Incorrect file format");
        }

        if (file.Length > 5 * 1024 * 1024)
        {
            return BadRequest("File is too large");
        }

        var url = await _storage.SaveAsync(file);

        int nextOrder = 1;

        if (await _db.CategoryImages.Where(i => i.CategoryId == id).AnyAsync())
        {
            nextOrder = await _db.CategoryImages
                                    .Where(i => i.CategoryId == id)
                                    .MaxAsync(i => i.Order) + 1;
        }

        var categoryImage = new CategoryImage
        {
            CategoryId = category.Id,
            ImageUrl = url,
            Order = nextOrder
        };

        _db.CategoryImages.Add(categoryImage);
        await _db.SaveChangesAsync();

        return new ImageDto
        {
            Id = categoryImage.Id,
            ImageUrl = categoryImage.ImageUrl
        };
    }

    [Authorize(Roles = "admin")]
    [HttpDelete("{id}/images/{imageId}")]
    public async Task<ActionResult> DeleteImageAsync(int id, int imageId)
    {
        var image = await _db.CategoryImages
                                    .Where(i => i.Id == imageId
                                        && i.CategoryId == id)
                                    .FirstOrDefaultAsync();

        if (image == null) return NotFound();

        _db.CategoryImages.Remove(image);
        await _db.SaveChangesAsync();

        await _storage.DeleteAsync(image.ImageUrl);

        return NoContent();
    }

    private static IQueryable<CategoryDto> ToCategoryDtos(IQueryable<Category> query, string lang)
    {
        return query.Select(c => new CategoryDto
        {
            Id = c.Id,
            Slug = c.Slug,
            Name = c.Translations
                    .Where(t => t.Language == lang)
                    .Select(t => t.Name)
                    .FirstOrDefault()
                    ?? "",
            Images = c.Images
                    .OrderBy(i => i.Order)
                    .Select(i => i.ImageUrl)
                    .ToList()
        });
    }
}
