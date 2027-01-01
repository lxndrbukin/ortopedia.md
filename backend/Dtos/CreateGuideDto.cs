using System.ComponentModel.DataAnnotations;

namespace Ortopedia.Api.Dtos;

public class CreateGuideDto
{
    [Required]
    [RegularExpression("^[a-z0-9-]+$")]
    public string Slug { get; set; } = "";
    [MinLength(1)]
    public List<CreateGuideTranslationDto> Translations { get; set; } = [];
}
