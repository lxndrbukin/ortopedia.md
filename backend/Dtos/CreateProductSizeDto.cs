using System.ComponentModel.DataAnnotations;

namespace Ortopedia.Api.Dtos;

public class CreateProductSizeDto
{
    public int SizeFrom { get; set; }
    public int SizeTo { get; set; }
    [Range(1, 1000000)]
    public decimal Price { get; set; }
}
