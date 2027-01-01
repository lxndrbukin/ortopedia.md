namespace Ortopedia.Api.Dtos;

public class GuideEditDto
{
    public int Id { get; set; }
    public string Slug { get; set; } = "";
    public int Order { get; set; }
    public List<CreateGuideTranslationDto> Translations { get; set; } = [];
    public List<ImageDto> Images { get; set; } = [];
}
