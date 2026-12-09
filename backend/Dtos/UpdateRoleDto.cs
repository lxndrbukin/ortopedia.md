using System.ComponentModel.DataAnnotations;

namespace Ortopedia.Api.Dtos;

public class UpdateRoleDto
{
    [Required]
    [RegularExpression("^(user|admin)$")]
    public string Role { get; set; } = "";
}