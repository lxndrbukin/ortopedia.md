namespace Ortopedia.Api.Services;

public class LocalImageStorage : IImageStorage
{
    private readonly string _folderPath;

    public LocalImageStorage(IWebHostEnvironment env)
    {
        _folderPath = Path.Combine(env.WebRootPath, "uploads");
    }

    public async Task<string> SaveAsync(IFormFile file)
    {
        string extension = Path.GetExtension(file.FileName);
        var randomName = Guid.NewGuid() + extension;
        string fullPath = Path.Combine(_folderPath, randomName);
        using var stream = File.Create(fullPath);
        await file.CopyToAsync(stream);

        return $"/uploads/{randomName}";
    }

    public Task DeleteAsync(string url)
    {
        string fileName = Path.GetFileName(url);
        string fullPath = Path.Combine(_folderPath, fileName);
        if (File.Exists(fullPath))
        {
            File.Delete(fullPath);
        }

        return Task.CompletedTask;
    }
}