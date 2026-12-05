namespace Ortopedia.Api.Models;

public class CategoryImage : BaseEntity
{
    public string ImageUrl { get; set; } = "";
    public int Order { get; set; }
    public int CategoryId { get; set; }
}