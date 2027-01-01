namespace Ortopedia.Api.Models;

public class GuideTranslation : BaseEntity
{
    public GuideTranslation(string language)
    {
        if (string.IsNullOrEmpty(language))
        {
            throw new ArgumentException("Language is required");
        }

        Language = language;
    }

    public int GuideId { get; set; }
    public string Language { get; private set; }
    public string Title { get; set; } = "";
    public string Summary { get; set; } = "";
    public string Text { get; set; } = "";
}
