namespace Ortopedia.Api.Dtos;

public class CreateCategoryDto
{
    public string Slug { get; set; } = "";
    public int Order { get; set; }
    public List<CreateCategoryTranslationDto> Translations { get; set; } = [];
}