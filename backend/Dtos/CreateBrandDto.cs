using System.ComponentModel.DataAnnotations;

namespace Ortopedia.Api.Dtos;

public class CreateBrandDto
{
    [Required]
    public string Name { get; set; } = "";
}
