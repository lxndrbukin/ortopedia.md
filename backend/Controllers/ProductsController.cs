using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Ortopedia.Api.Data;
using Ortopedia.Api.Dtos;
using Ortopedia.Api.Models;

namespace Ortopedia.Api.Controllers;

[ApiController]
[Route("api/products")]
public class ProductsController : ControllerBase
{
    private readonly AppDbContext _db;

    public ProductsController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<List<ProductDto>> GetAllAsync(string lang = "ro", int? categoryId = null)
    {
        IQueryable<Product> query = _db.Products;
        if (categoryId != null)
        {
            query = query.Where(p => p.CategoryId == categoryId);
        }

        return await ToProductDtos(query, lang).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<ProductDto>> GetByIdAsync(int id, string lang = "ro")
    {
        IQueryable<Product> query = _db.Products.Where(p => p.Id == id);
        var product = await ToProductDtos(query, lang).FirstOrDefaultAsync();

        if (product == null) return NotFound();

        return product;
    }

    [Authorize(Roles = "admin")]
    [HttpPost]
    public async Task<ActionResult<ProductDto>> CreateAsync(CreateProductDto dto, string lang = "ro")
    {
        if (!await _db.Categories.AnyAsync(c => c.Id == dto.CategoryId))
        {
            return BadRequest("Category does not exist");
        }

        var product = new Product
        {
            Price = dto.Price,
            CategoryId = dto.CategoryId
        };

        foreach (var t in dto.Translations)
        {
            var translation = new ProductTranslation(t.Language)
            {
                Title = t.Title,
                Description = t.Description
            };

            product.Translations.Add(translation);
        }

        _db.Products.Add(product);
        await _db.SaveChangesAsync();

        var result = new ProductDto()
        {
            Id = product.Id,
            Price = product.Price,
            CategoryId = product.CategoryId,
            Title = product.Translations
                            .Where(t => t.Language == lang)
                            .Select(t => t.Title)
                            .FirstOrDefault() ?? "",
            Description = product.Translations
                            .Where(t => t.Language == lang)
                            .Select(t => t.Description)
                            .FirstOrDefault()
        };

        return Created($"/api/products/{product.Id}", result);
    }

    [Authorize(Roles = "admin")]
    [HttpDelete("{id}")]
    public async Task<ActionResult> DeleteAsync(int id)
    {
        var product = await _db.Products.FindAsync(id);

        if (product == null) return NotFound();

        _db.Products.Remove(product);
        await _db.SaveChangesAsync();

        return NoContent();
    }

    [Authorize(Roles = "admin")]
    [HttpPut("{id}")]
    public async Task<ActionResult<ProductDto>> UpdateAsync(int id, CreateProductDto dto, string lang = "ro")
    {
        var product = await _db.Products
                        .Include(p => p.Translations)
                        .Where(p => p.Id == id)
                        .FirstOrDefaultAsync();

        if (product == null) return NotFound();

        if (!await _db.Categories.AnyAsync(c => c.Id == dto.CategoryId))
        {
            return BadRequest("Category does not exist");
        }

        product.Price = dto.Price;
        product.CategoryId = dto.CategoryId;

        product.Translations.Clear();

        foreach (var t in dto.Translations)
        {
            var translation = new ProductTranslation(t.Language)
            {
                Title = t.Title,
                Description = t.Description
            };

            product.Translations.Add(translation);
        }

        await _db.SaveChangesAsync();

        var result = await ToProductDtos(_db.Products.Where(p => p.Id == id), lang).FirstAsync();
        return result;
    }

    private static IQueryable<ProductDto> ToProductDtos(IQueryable<Product> query, string lang)
    {
        return query.Select(p => new ProductDto
        {
            Id = p.Id,
            Price = p.Price,
            CategoryId = p.CategoryId,
            Images = p.Images
                        .OrderBy(i => i.Order)
                        .Select(i => i.ImageUrl)
                        .ToList(),
            Title = p.Translations
                        .Where(t => t.Language == lang)
                        .Select(t => t.Title)
                        .FirstOrDefault()
                        ?? "",
            Description = p.Translations
                        .Where(t => t.Language == lang)
                        .Select(t => t.Description)
                        .FirstOrDefault(),
        });
    }
}