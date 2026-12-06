using System.ComponentModel.DataAnnotations;

namespace Ortopedia.Api.Dtos;

public class CreateCategoryDto
{
    [Required]
    [RegularExpression("^[a-z0-9-]+$")]
    public string Slug { get; set; } = "";
    public int Order { get; set; }
    [MinLength(1)]
    public List<CreateCategoryTranslationDto> Translations { get; set; } = [];
}