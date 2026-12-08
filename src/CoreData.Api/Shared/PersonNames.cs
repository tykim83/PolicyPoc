namespace CoreData.Api.Shared;

public static class PersonNames
{
    public static readonly string[] Titles = ["Mr", "Mrs", "Ms", "Miss", "Dr", "Mx"];

    // "Mr John Smith"
    public static string Join(params string?[] parts) =>
        string.Join(' ', parts.Where(p => !string.IsNullOrWhiteSpace(p)).Select(p => p!.Trim()));
}
