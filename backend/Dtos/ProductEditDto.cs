namespace Ortopedia.Api.Dtos;

public class ProductEditDto
{
    public int Id { get; set; }
    public int CategoryId { get; set; }
    public int? BrandId { get; set; }
    public string? Season { get; set; }
    public string? Gender { get; set; }
    public List<CreateProductTranslationDto> Translations { get; set; } = [];
    public List<CreateProductSizeDto> Sizes { get; set; } = [];
    public List<ImageDto> Images { get; set; } = [];
}
