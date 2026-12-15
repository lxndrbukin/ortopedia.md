namespace Ortopedia.Api.Dtos;

public class ProductDto
{
    public int Id { get; set; }
    public decimal Price { get; set; }
    public int CategoryId { get; set; }
    public List<string> Images { get; set; } = [];
    public string Title { get; set; } = "";
    public string? Description { get; set; }
    public string? Season { get; set; }
}
