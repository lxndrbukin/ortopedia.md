using System.ComponentModel.DataAnnotations;

namespace Ortopedia.Api.Dtos;

public class ReorderCategoriesDto
{
    [MinLength(1)]
    public List<int> CategoryIds { get; set; } = [];
}
