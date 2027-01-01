namespace Ortopedia.Api.Models;

public class GuideImage : BaseEntity
{
    public string ImageUrl { get; set; } = "";
    public int Order { get; set; }
    public int GuideId { get; set; }
}
