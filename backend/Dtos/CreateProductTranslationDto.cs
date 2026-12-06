using System.ComponentModel.DataAnnotations;

namespace Ortopedia.Api.Dtos;

public class CreateProductTranslationDto
{
    [RegularExpression("^(ro|ru|en)$")]
    public string Language { get; set; } = "";
    [Required]
    public string Title { get; set; } = "";
    public string? Description { get; set; }
}