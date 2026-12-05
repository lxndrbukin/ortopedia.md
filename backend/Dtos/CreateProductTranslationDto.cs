namespace Ortopedia.Api.Dtos;

public class CreateProductTranslationDto
{
    public string Language { get; set; } = "";
    public string Title { get; set; } = "";
    public string? Description { get; set; }
}