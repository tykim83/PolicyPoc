namespace CoreData.Api.Shared.Model;

// Ids of things inside a document (addresses, drivers, vehicles):
// new ones come without an id and get a GUID, existing ones keep theirs.
public static class Ids
{
    public static string KeepOrNew(string? id) => string.IsNullOrWhiteSpace(id) ? Guid.NewGuid().ToString() : id;

    // The ids that are sent must not repeat (new items have none yet).
    public static bool AreUnique(IEnumerable<string?> ids)
    {
        var sent = ids.Where(id => !string.IsNullOrWhiteSpace(id)).ToList();
        return sent.Distinct().Count() == sent.Count;
    }
}
