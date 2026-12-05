namespace Ortopedia.Api.Dtos;

public class CreateProductDto
{
    public decimal Price { get; set; }
    public int CategoryId { get; set; }
    public List<CreateProductTranslationDto> Translations { get; set; } = [];
}