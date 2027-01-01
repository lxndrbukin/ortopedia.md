namespace Ortopedia.Api.Models;

public class Guide : BaseEntity
{
    public int Order { get; set; }
    public string Slug { get; set; } = "";
    public List<GuideTranslation> Translations { get; set; } = [];
    public List<GuideImage> Images { get; set; } = [];
}
