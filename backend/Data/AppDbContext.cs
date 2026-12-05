using Microsoft.EntityFrameworkCore;
using Ortopedia.Api.Models;

namespace Ortopedia.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Product> Products { get; set; }
    public DbSet<ProductImage> ProductImages { get; set; }
    public DbSet<ProductTranslation> ProductTranslations { get; set; }
    public DbSet<Category> Categories { get; set; }
    public DbSet<CategoryImage> CategoryImages { get; set; }
    public DbSet<CategoryTranslation> CategoryTranslations { get; set; }
}