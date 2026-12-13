namespace Ortopedia.Api.Dtos;

public class PagedProductsDto
{
    public List<ProductDto> Items { get; set; } = [];
    public int TotalCount { get; set; }
    public int Page { get; set; }
    public int PageSize { get; set; }
}
