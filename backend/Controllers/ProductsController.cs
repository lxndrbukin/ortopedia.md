using System.ComponentModel.DataAnnotations;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Ortopedia.Api.Data;
using Ortopedia.Api.Dtos;
using Ortopedia.Api.Models;
using Ortopedia.Api.Services;

namespace Ortopedia.Api.Controllers;

[ApiController]
[Route("api/products")]
public class ProductsController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly IImageStorage _storage;

    public ProductsController(AppDbContext db, IImageStorage storage)
    {
        _db = db;
        _storage = storage;
    }

    [HttpGet]
    public async Task<ActionResult<PagedProductsDto>> GetAllAsync(
                                            string lang = "ro",
                                            int? categoryId = null,
                                            [FromQuery] List<int?>? brandId = null,
                                            [FromQuery] List<int?>? size = null,
                                            decimal? minPrice = null,
                                            decimal? maxPrice = null,
                                            [FromQuery] List<string?>? season = null,
                                            [RegularExpression("^(F|M)$")]
                                            string? gender = null,
                                            [Range(1, 50)] int pageSize = 10,
                                            [RegularExpression("^(newest|price-desc|price-asc)$")]
                                            string sort = "newest",
                                            int? excludeId = null,
                                            string? search = null,
                                            [Range(1, int.MaxValue)] int page = 1)
    {
        IQueryable<Product> query = _db.Products;

        if (sort == "price-asc")
        {
            query = query.OrderBy(p => p.Sizes
                        .Min(s => (decimal?)s.Price))
                        .ThenByDescending(p => p.Id);
        }
        else if (sort == "price-desc")
        {
            query = query.OrderBy(p => !p.Sizes.Any())
                        .ThenByDescending(p => p.Sizes
                            .Min(s => (decimal?)s.Price))
                        .ThenByDescending(p => p.Id);
        }
        else
        {
            query = query.OrderByDescending(p => p.Id);
        }

        if (categoryId != null)
        {
            query = query.Where(p => p.CategoryId == categoryId);
        }

        if (brandId != null)
        {
            query = query.Where(p => brandId.Contains(p.BrandId));
        }

        if (size != null)
        {
            query = query.Where(p => p.Sizes
                .Any(s => size.Any(x => s.SizeFrom <= x && x <= s.SizeTo)));
        }

        if (minPrice != null)
        {
            query = query.Where(p => p.Sizes
                        .Any(s => s.Price >= minPrice));
        }

        if (maxPrice != null)
        {
            query = query.Where(p => p.Sizes
                        .Any(s => s.Price <= maxPrice));
        }

        if (gender != null)
        {
            query = query.Where(p => p.Gender == gender || p.Gender == null);
        }

        if (season != null)
        {
            List<string?> allowed = ["winter", "summer", "autumn-spring"];
            if (season.Any(s => !allowed.Contains(s))) return BadRequest("Invalid season");
            query = query.Where(p => season.Contains(p.Season));
        }

        if (excludeId != null)
        {
            query = query.Where(p => p.Id != excludeId);
        }

        if (!string.IsNullOrWhiteSpace(search))
        {
            query = query.Where(p => p.Translations.Any(t =>
                t.Language == lang &&
                EF.Functions.ILike(t.Title, $"%{search}%")));
        }

        var totalCount = await query.CountAsync();

        query = query
                .Skip((page - 1) * pageSize)
                .Take(pageSize);

        var productsList = await ToProductDtos(query, lang).ToListAsync();

        return new PagedProductsDto
        {
            Items = productsList,
            TotalCount = totalCount,
            Page = page,
            PageSize = pageSize
        };
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<ProductDto>> GetByIdAsync(int id, string lang = "ro")
    {
        IQueryable<Product> query = _db.Products.Where(p => p.Id == id);
        var product = await ToProductDtos(query, lang).FirstOrDefaultAsync();

        if (product == null) return NotFound();

        return product;
    }

    [Authorize(Roles = "admin")]
    [HttpGet("{id}/edit")]
    public async Task<ActionResult<ProductEditDto>> GetForEditAsync(int id)
    {
        var product = await _db.Products.Where(p => p.Id == id)
                                        .Include(p => p.Translations)
                                        .Include(p => p.Sizes)
                                        .Include(p => p.Images)
                                        .FirstOrDefaultAsync();

        if (product == null) return NotFound();

        return new ProductEditDto
        {
            Id = product.Id,
            CategoryId = product.CategoryId,
            BrandId = product.BrandId,
            Season = product.Season,
            Gender = product.Gender,
            Translations = product.Translations
                                .Select(t => new CreateProductTranslationDto
                                {
                                    Language = t.Language,
                                    Title = t.Title,
                                    Description = t.Description
                                })
                                .ToList(),
            Sizes = product.Sizes
                                .OrderBy(s => s.SizeFrom)
                                .Select(s => new CreateProductSizeDto
                                {
                                    SizeFrom = s.SizeFrom,
                                    SizeTo = s.SizeTo,
                                    Price = s.Price
                                })
                                .ToList(),
            Images = product.Images
                                .OrderBy(i => i.Order)
                                .Select(i => new ImageDto{
                                    Id = i.Id,
                                    ImageUrl = i.ImageUrl
                                })
                                .ToList()
        };
    }

    [Authorize(Roles = "admin")]
    [HttpPost]
    public async Task<ActionResult<ProductDto>> CreateAsync(CreateProductDto dto, string lang = "ro")
    {
        if (!await _db.Categories.AnyAsync(c => c.Id == dto.CategoryId))
        {
            return BadRequest("Category does not exist");
        }

        if (dto.BrandId != null && !await _db.Brands.AnyAsync(b => b.Id == dto.BrandId))
        {
            return BadRequest("Brand does not exist");
        }

        if (dto.Sizes.Any(s => s.SizeFrom > s.SizeTo))
        {
            return BadRequest("'From' size can't be larger than 'To'");
        }

        var product = new Product
        {
            CategoryId = dto.CategoryId,
            Season = dto.Season,
            BrandId = dto.BrandId,
            Gender = dto.Gender
        };

        foreach (var s in dto.Sizes)
        {
            var size = new ProductSize
            {
                SizeFrom = s.SizeFrom,
                SizeTo = s.SizeTo,
                Price = s.Price
            };

            product.Sizes.Add(size);
        }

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

        var result = await ToProductDtos(_db.Products.Where(p => p.Id == product.Id), lang).FirstAsync();

        return Created($"/api/products/{product.Id}", result);
    }

    [Authorize(Roles = "admin")]
    [HttpDelete("{id:int}")]
    public async Task<ActionResult> DeleteAsync(int id)
    {
        var product = await _db.Products
                                .Include(p => p.Images)
                                .Where(p => p.Id == id)
                                .FirstOrDefaultAsync();

        if (product == null) return NotFound();

        var imageUrls = product.Images.Select(i => i.ImageUrl).ToList();

        _db.Products.Remove(product);
        await _db.SaveChangesAsync();

        foreach (var url in imageUrls)
        {
            await _storage.DeleteAsync(url);
        }

        return NoContent();
    }

    [Authorize(Roles = "admin")]
    [HttpPut("{id:int}")]
    public async Task<ActionResult<ProductDto>> UpdateAsync(int id, CreateProductDto dto, string lang = "ro")
    {
        var product = await _db.Products
                        .Include(p => p.Translations)
                        .Include(p => p.Sizes)
                        .Where(p => p.Id == id)
                        .FirstOrDefaultAsync();

        if (product == null) return NotFound();

        if (!await _db.Categories.AnyAsync(c => c.Id == dto.CategoryId))
        {
            return BadRequest("Category does not exist");
        }

        if (dto.BrandId != null && !await _db.Brands.AnyAsync(b => b.Id == dto.BrandId))
        {
            return BadRequest("Brand does not exist");
        }

        if (dto.Sizes.Any(s => s.SizeFrom > s.SizeTo))
        {
            return BadRequest("'From' size can't be larger than 'To'");
        }

        product.Gender = dto.Gender;
        product.Season = dto.Season;
        product.CategoryId = dto.CategoryId;
        product.BrandId = dto.BrandId;

        product.Sizes.Clear();
        product.Translations.Clear();

        foreach (var s in dto.Sizes)
        {
            var size = new ProductSize
            {
                SizeFrom = s.SizeFrom,
                SizeTo = s.SizeTo,
                Price = s.Price
            };

            product.Sizes.Add(size);
        }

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

    [Authorize(Roles = "admin")]
    [HttpPost("{id:int}/images")]
    public async Task<ActionResult<ProductDto>> AddImageAsync(int id, IFormFile file, string lang = "ro")
    {
        var product = await _db.Products.FindAsync(id);

        if (product == null) return NotFound();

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

        if (await _db.ProductImages.Where(i => i.ProductId == id).AnyAsync())
        {
            nextOrder = await _db.ProductImages
                                    .Where(i => i.ProductId == id)
                                    .MaxAsync(i => i.Order) + 1;
        }

        var productImage = new ProductImage
        {
            ProductId = product.Id,
            ImageUrl = url,
            Order = nextOrder
        };

        _db.ProductImages.Add(productImage);
        await _db.SaveChangesAsync();

        return await ToProductDtos(_db.Products
                                    .Where(p => p.Id == id), lang)
                                    .FirstAsync();
    }

    [Authorize(Roles = "admin")]
    [HttpDelete("{id:int}/images/{imageId}")]
    public async Task<ActionResult<ProductDto>> DeleteImageAsync(int id, int imageId, string lang = "ro")
    {
        var image = await _db.ProductImages
                                .Where(i => i.ProductId == id &&
                                    i.Id == imageId)
                                .FirstOrDefaultAsync();

        if (image == null) return NotFound();

        _db.ProductImages.Remove(image);
        await _db.SaveChangesAsync();

        await _storage.DeleteAsync(image.ImageUrl);

        return await ToProductDtos(_db.Products
                                .Where(p => p.Id == id), lang)
                                .FirstAsync();
    }

    [HttpGet("price-range")]
    public async Task<PriceRangeDto> GetPriceRangeAsync()
    {
        var min = await _db.ProductSizes.MinAsync(s => (decimal?)s.Price);
        var max = await _db.ProductSizes.MaxAsync(s => (decimal?)s.Price);

        return new PriceRangeDto
        {
            Min = min,
            Max = max
        };
    }

    [HttpGet("sizes")]
    public async Task<ActionResult<List<int>>> GetSizesAsync()
    {
        var sizeRanges = await _db.ProductSizes
                                    .Select(s => new { s.SizeFrom, s.SizeTo })
                                    .ToListAsync();

        List<int> sizes = [];

        foreach (var sizeRange in sizeRanges)
        {
            foreach (var size in Enumerable
                                    .Range(
                                        sizeRange.SizeFrom,
                                        sizeRange.SizeTo - sizeRange.SizeFrom + 1)
                                    )
            {
                sizes.Add(size);
            }
        }

        return sizes.Distinct().OrderBy(s => s).ToList();
    }

    private static IQueryable<ProductDto> ToProductDtos(IQueryable<Product> query, string lang)
    {
        return query.Select(p => new ProductDto
        {
            Id = p.Id,
            CategoryId = p.CategoryId,
            MinPrice = p.Sizes
                        .Min(s => (decimal?)s.Price),
            CategoryName = p.Category!.Translations
                        .Where(t => t.Language == lang)
                        .Select(t => t.Name)
                        .FirstOrDefault()
                        ?? "",
            Images = p.Images
                        .OrderBy(i => i.Order)
                        .Select(i => i.ImageUrl)
                        .ToList(),
            Title = p.Translations
                        .Where(t => t.Language == lang)
                        .Select(t => t.Title)
                        .FirstOrDefault()
                        ?? "",
            Gender = p.Gender,
            Description = p.Translations
                        .Where(t => t.Language == lang)
                        .Select(t => t.Description)
                        .FirstOrDefault(),
            Sizes = p.Sizes
                        .OrderBy(s => s.SizeFrom)
                        .Select(s => new ProductSizeDto
                        {
                            SizeFrom = s.SizeFrom,
                            SizeTo = s.SizeTo,
                            Price = s.Price
                        })
                        .ToList(),
            Season = p.Season,
            BrandId = p.BrandId,
            BrandName = p.Brand != null ? p.Brand.Name : null
        });
    }
}
