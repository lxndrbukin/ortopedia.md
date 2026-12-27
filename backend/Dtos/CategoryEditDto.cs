namespace Ortopedia.Api.Dtos;

public class CategoryEditDto
{
    public int Id { get; set; }
    public string Slug { get; set; } = "";
    public int Order { get; set; }
    public List<CreateCategoryTranslationDto> Translations { get; set; } = [];
    public List<ImageDto> Images { get; set; } = [];
}
