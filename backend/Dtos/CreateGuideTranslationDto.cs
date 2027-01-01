using System.ComponentModel.DataAnnotations;

namespace Ortopedia.Api.Dtos;

public class CreateGuideTranslationDto
{
    [RegularExpression("^(ro|ru|en)$")]
    public string Language { get; set; } = "";
    [Required]
    public string Title { get; set; } = "";
    [Required]
    public string Summary { get; set; } = "";
    [Required]
    public string Text { get; set; } = "";
}
