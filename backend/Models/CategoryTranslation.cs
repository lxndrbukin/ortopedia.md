namespace Ortopedia.Api.Models;

public class CategoryTranslation : BaseEntity
{
    public CategoryTranslation(string language)
    {
        if (string.IsNullOrEmpty(language))
        {
            throw new ArgumentException("Language is required");
        }

        Language = language;
    }
    
    public string Language { get; private set; }
    public string Name { get; set; } = "";
    public int CategoryId { get; set; }
}