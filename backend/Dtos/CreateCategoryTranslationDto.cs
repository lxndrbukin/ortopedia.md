namespace Ortopedia.Api.Dtos;

public class CreateCategoryTranslationDto
{
    public string Language { get; set; } = "";
    public string Name { get; set; } = "";
    public string Slug { get; set; } = "";
}