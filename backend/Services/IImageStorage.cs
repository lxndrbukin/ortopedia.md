namespace Ortopedia.Api.Services;

public interface IImageStorage
{
    Task<string> SaveAsync(IFormFile file);
    Task DeleteAsync(string url);
}