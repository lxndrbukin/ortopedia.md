namespace Ortopedia.Api.Models;

public class ProductSize : BaseEntity
{
    public int SizeFrom { get; set; }
    public int SizeTo { get; set; }
    public decimal Price { get; set; }
    public int ProductId { get; set; }
}
