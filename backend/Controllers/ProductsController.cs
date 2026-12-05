using Microsoft.AspNetCore.Mvc;
using Ortopedia.Api.Data;
using Ortopedia.Api.Dtos;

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
    public List<ProductDto> GetAll(string lang = "ro")
    {
        return _db.Products
            .Select(p => new ProductDto
            {
                Id = p.Id,
                Price = p.Price,
                CategoryId = p.CategoryId,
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
            .ToList();
    }
}