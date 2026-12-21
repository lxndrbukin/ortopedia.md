using Ortopedia.Api.Models;

namespace Ortopedia.Api.Dtos;

public class ProductDto
{
    public int Id { get; set; }
    public decimal? MinPrice { get; set; }
    public List<ProductSizeDto> Sizes { get; set; } = [];
    public int CategoryId { get; set; }
    public string? Gender { get; set; }
    public string CategoryName { get; set; } = "";
    public List<string> Images { get; set; } = [];
    public string Title { get; set; } = "";
    public string? Description { get; set; }
    public string? Season { get; set; }
    public int? BrandId { get; set; }
    public string? BrandName { get; set; }
}
