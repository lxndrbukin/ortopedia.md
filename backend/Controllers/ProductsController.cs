using Microsoft.EntityFrameworkCore;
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

        return await query.Select(p => new ProductDto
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
        })
                    .ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<ProductDto>> GetByIdAsync(int id, string lang = "ro")
    {
        IQueryable<Product> query = _db.Products.Where(p => p.Id == id);
        var product = await query.Select(p => new ProductDto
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
        })
                    .FirstOrDefaultAsync();

        if (product == null)
        {
            return NotFound();
        }

        return product;
    }

    [HttpPost]
    public async Task<ActionResult<ProductDto>> CreateAsync(CreateProductDto dto, string lang = "ro")
    {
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
}