using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Ortopedia.Api.Data;
using Ortopedia.Api.Dtos;
using Ortopedia.Api.Models;
using Ortopedia.Api.Services;

namespace Ortopedia.Api.Controllers;

[ApiController]
[Route("api/guides")]
public class GuidesController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly IImageStorage _storage;

    public GuidesController(AppDbContext db, IImageStorage storage)
    {
        _db = db;
        _storage = storage;
    }

    [HttpGet]
    public async Task<ActionResult<List<GuideDto>>> GetAllAsync(string lang = "ro")
    {
        IQueryable<Guide> query = _db.Guides.OrderBy(g => g.Order);
        return await ToGuideDtos(query, lang).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<GuideDto>> GetByIdAsync(int id, string lang = "ro")
    {
        IQueryable<Guide> query = _db.Guides.Where(g => g.Id == id);
        var guide = await ToGuideDtos(query, lang).FirstOrDefaultAsync();

        if (guide == null) return NotFound();

        return guide;
    }

    [Authorize(Roles = "admin")]
    [HttpPost]
    public async Task<ActionResult<GuideDto>> CreateAsync(CreateGuideDto dto, string lang = "ro")
    {
        if (await _db.Guides.AnyAsync(c => c.Slug == dto.Slug))
        {
            return Conflict("Slug already in use");
        }

        int nextOrder = 1;

        if (await _db.Guides.AnyAsync())
        {
            nextOrder = await _db.Guides.MaxAsync(c => c.Order) + 1;
        }

        var guide = new Guide
        {
            Order = nextOrder,
            Slug = dto.Slug
        };

        foreach (var t in dto.Translations)
        {
            var translation = new GuideTranslation(t.Language)
            {
                Title = t.Title,
                Summary = t.Summary,
                Text = t.Text
            };

            guide.Translations.Add(translation);
        }

        _db.Guides.Add(guide);
        await _db.SaveChangesAsync();

        return await ToGuideDtos(_db.Guides.Where(g => g.Id == guide.Id), lang).FirstAsync();
    }

    [Authorize(Roles = "admin")]
    [HttpPut("{id:int}")]
    public async Task<ActionResult<GuideDto>> UpdateAsync(int id, CreateGuideDto dto, string lang = "ro")
    {
        var guide = await _db.Guides
                            .Include(g => g.Translations)
                            .Where(g => g.Id == id)
                            .FirstOrDefaultAsync();

        if (guide == null) return NotFound();

        if (await _db.Guides.AnyAsync(g => g.Slug == dto.Slug && g.Id != id))
        {
            return Conflict("Slug already in use");
        }

        guide.Slug = dto.Slug;

        guide.Translations.Clear();

        foreach (var t in dto.Translations)
        {
            var translation = new GuideTranslation(t.Language)
            {
                Title = t.Title,
                Summary = t.Summary,
                Text = t.Text
            };

            guide.Translations.Add(translation);
        }

        await _db.SaveChangesAsync();

        return await ToGuideDtos(_db.Guides.Where(g => g.Id == guide.Id), lang).FirstAsync();
    }

    [Authorize(Roles = "admin")]
    [HttpDelete("{id:int}")]
    public async Task<ActionResult> DeleteAsync(int id)
    {
        var guide = await _db.Guides
                            .Include(g => g.Images)
                            .Where(g => g.Id == id)
                            .FirstOrDefaultAsync();

        if (guide == null) return NotFound();

        var imageUrls = guide.Images.Select(i => i.ImageUrl).ToList();

        _db.Guides.Remove(guide);
        await _db.SaveChangesAsync();

        foreach (var url in imageUrls)
        {
            await _storage.DeleteAsync(url);
        }

        return NoContent();
    }

    private static IQueryable<GuideDto> ToGuideDtos(IQueryable<Guide> query, string lang)
    {
        return query.Select(g => new GuideDto
        {
            Id = g.Id,
            Slug = g.Slug,
            Title = g.Translations
                    .Where(t => t.Language == lang)
                    .Select(t => t.Title)
                    .FirstOrDefault() ?? "",
            Summary = g.Translations
                    .Where(t => t.Language == lang)
                    .Select(t => t.Summary)
                    .FirstOrDefault() ?? "",
            Text = g.Translations
                    .Where(t => t.Language == lang)
                    .Select(t => t.Text)
                    .FirstOrDefault() ?? "",
            Images = g.Images
                    .OrderBy(i => i.Order)
                    .Select(i => i.ImageUrl)
                    .ToList()
        });
    }
}
