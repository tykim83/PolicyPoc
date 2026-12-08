namespace CoreData.Api.Features.Policies.Shared;

// Allowed values, shared by validators. Will move to the Metadata area later.
public static class PolicyLookups
{
    public static readonly string[] PolicyTypes = ["Fleet", "Private"];
    public static readonly string[] CoverTypes = ["FullyComprehensive", "ThirdPartyOnly", "ThirdPartyFireAndTheft", "Multiple"];
    public static readonly string[] ClassesOfBusiness = ["Motor", "Motor Fleet", "Commercial Motor"];
    public static readonly string[] SubClassesOfBusiness = ["Private Car", "Commercial Vehicle", "Fleet", "Motor Trade", "Taxi / Private Hire"];
    public static readonly string[] PolicyholderTypes = ["Person", "Organisation"];
    public static readonly string[] Titles = ["Mr", "Mrs", "Ms", "Miss", "Dr", "Mx"];
    public static readonly string[] VehicleTypes = ["Car", "Van", "Pickup", "Minibus", "HGV", "Motorcycle", "Other"];
    public static readonly string[] FuelTypes = ["Petrol", "Diesel", "Hybrid", "Electric", "Other"];
    public static readonly string[] SecurityDevices = ["Immobiliser", "Alarm", "Alarm and immobiliser", "Steering lock"];
    public static readonly string[] Adaptations = ["PreferredCommunicationMethod", "PreferredCommunicationFormat", "OtherRequirements"];

    public const string Fleet = "Fleet";

    // "ab12 cde" -> "AB12CDE": how registrations are stored and compared.
    public static string NormalizeRegistration(string registration) => registration.Replace(" ", "").ToUpperInvariant();
    public const string InsurerClientType = "Insurer";
}
