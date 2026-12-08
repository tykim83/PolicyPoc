namespace CoreData.Api.Features.Policies.Shared;

// Values and helpers the policy rules depend on (the value lists themselves are in Shared/Constants/Picklists).
public static class PolicyRules
{
    // Year of account is Fleet only.
    public const string Fleet = "Fleet";

    // When the client is an insurer, it is the insurer on the policy.
    public const string InsurerClientType = "Insurer";

    // "ab12 cde" -> "AB12CDE": how registrations are stored and compared.
    public static string NormalizeRegistration(string registration) => registration.Replace(" ", "").ToUpperInvariant();
}
