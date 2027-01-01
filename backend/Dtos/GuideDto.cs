namespace Ortopedia.Api.Dtos;

public class GuideDto
{
    public int Id { get; set; }
    public string Slug { get; set; } = "";
    public string Title { get; set; } = "";
    public string Summary { get; set; } = "";
    public string Text { get; set; } = "";
    public List<string> Images { get; set; } = [];

}
