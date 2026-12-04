namespace Ortopedia.Api.Models;

public class Category : BaseEntity
{
    public string Slug { get; set; } = "";
    public int Order { get; set; }
    public List<CategoryTranslation> Translations { get; set; } = [];
    public List<CategoryImage> Images { get; set; } = [];
    public List<Product> Products { get; set; } = [];
}

