using System.ComponentModel.DataAnnotations;

namespace Ortopedia.Api.Dtos;

public class CreateProductDto
{
    public int CategoryId { get; set; }
    [MinLength(1)]
    public List<CreateProductTranslationDto> Translations { get; set; } = [];
    [RegularExpression("^(spring|summer|autumn|winter)$")]
    public string? Season { get; set; }
    public int? BrandId { get; set; }
    [MinLength(1)]
    public List<CreateProductSizeDto> Sizes { get; set; } = [];
}
