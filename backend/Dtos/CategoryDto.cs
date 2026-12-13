namespace Ortopedia.Api.Dtos;

public class CategoryDto
{
    public int Id { get; set; }
    public string Slug { get; set; } = "";
    public string Name { get; set; } = "";
    public List<string> Images { get; set; } = [];
}
