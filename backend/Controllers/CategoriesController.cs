using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Ortopedia.Api.Data;
using Ortopedia.Api.Models;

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
    public List<Category> GetAll()
    {
        return _db.Categories.Include(c => c.Translations).ToList();
    }
}