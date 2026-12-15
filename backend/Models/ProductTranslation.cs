namespace Ortopedia.Api.Models;

public class ProductTranslation : BaseEntity
{
    public ProductTranslation(string language)
    {
        if (string.IsNullOrEmpty(language))
        {
            throw new ArgumentException("Language is required");
        }

        Language = language;
    }

    public string Language { get; private set; }
    public string Title { get; set; } = "";
    public int ProductId { get; set; }
    public string? Description { get; set; }
}
