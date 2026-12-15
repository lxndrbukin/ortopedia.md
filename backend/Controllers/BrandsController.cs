using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Ortopedia.Api.Models;
using Ortopedia.Api.Data;
using Ortopedia.Api.Dtos;

namespace Ortopedia.Api.Controllers;

[ApiController]
[Route("api/brands")]
public class BrandsController : ControllerBase
{
    private readonly AppDbContext _db;

    public BrandsController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<ActionResult<List<BrandDto>>> GetAllAsync()
    {
        IQueryable<Brand> query = _db.Brands.OrderBy(b => b.Name);
        return await ToBrandDtos(query).ToListAsync();
    }

    [Authorize(Roles = "admin")]
    [HttpPost]
    public async Task<ActionResult<BrandDto>> CreateAsync(CreateBrandDto dto)
    {
        if (await _db.Brands.AnyAsync(b => b.Name == dto.Name))
        {
            return Conflict("Brand name already in use");
        }

        var brand = new Brand
        {
            Name = dto.Name
        };

        _db.Brands.Add(brand);
        await _db.SaveChangesAsync();

        var result = new BrandDto
        {
            Id = brand.Id,
            Name = brand.Name
        };

        return Created($"/api/brands/{brand.Id}", result);
    }

    [Authorize(Roles = "admin")]
    [HttpPut("{id}")]
    public async Task<ActionResult<BrandDto>> UpdateAsync(int id, CreateBrandDto dto)
    {
        var brand = await _db.Brands
                            .Where(b => b.Id == id)
                            .FirstOrDefaultAsync();

        if (brand == null) return NotFound();

        if (await _db.Brands.AnyAsync(b => b.Name == dto.Name && b.Id != id))
        {
            return Conflict("Brand name already in use");
        }

        brand.Name = dto.Name;

        await _db.SaveChangesAsync();

        var result = await ToBrandDtos(_db.Brands.Where(b => b.Id == id)).FirstAsync();

        return result;
    }

    [Authorize(Roles = "admin")]
    [HttpDelete("{id}")]
    public async Task<ActionResult> DeleteAsync(int id)
    {
        var brand = await _db.Brands
                            .Where(b => b.Id == id)
                            .FirstOrDefaultAsync();

        if (brand == null) return NotFound();

        if (await _db.Products.AnyAsync(p => p.BrandId == id))
        {
            return Conflict("Brand still has products");
        }

        _db.Brands.Remove(brand);
        await _db.SaveChangesAsync();

        return NoContent();
    }

    private static IQueryable<BrandDto> ToBrandDtos(IQueryable<Brand> query)
    {
        return query.Select(b => new BrandDto
        {
            Id = b.Id,
            Name = b.Name
        });
    }
}
