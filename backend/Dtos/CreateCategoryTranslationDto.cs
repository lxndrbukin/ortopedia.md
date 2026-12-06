using System.ComponentModel.DataAnnotations;

namespace Ortopedia.Api.Dtos;

public class CreateCategoryTranslationDto
{
    [RegularExpression("^(ro|ru|en)$")]
    public string Language { get; set; } = "";
    [Required]
    public string Name { get; set; } = "";
}