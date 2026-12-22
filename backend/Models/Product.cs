namespace Ortopedia.Api.Models;

public class Product : BaseEntity
{
    public int CategoryId { get; set; }
    public Category? Category { get; set; } = null;
    public string? Season { get; set; }
    public int? BrandId { get; set; }
    public string? Gender { get; set; }
    public Brand? Brand { get; set; } = null;
    public List<ProductImage> Images { get; set; } = [];
    public List<ProductTranslation> Translations { get; set; } = [];
    public List<ProductSize> Sizes { get; set; } = [];
}
