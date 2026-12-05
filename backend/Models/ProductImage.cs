namespace Ortopedia.Api.Models;

public class ProductImage : BaseEntity
{
    public string ImageUrl { get; set; } = "";
    public int Order { get; set; }
    public int ProductId { get; set; }
}