namespace CoreData.Api.Shared.Constants;

// Every value list a user picks from, in one place. In code for now; they will move to the
// database (Metadata area) later, and then only this class changes.
// Values that code branches on (entity roles, Fleet...) are not here: they stay next to the rule that uses them.
public static class Picklists
{
    // Policy
    public static readonly string[] PolicyTypes = ["Fleet", "Private"];
    public static readonly string[] CoverTypes = ["FullyComprehensive", "ThirdPartyOnly", "ThirdPartyFireAndTheft", "Multiple"];
    public static readonly string[] ClassesOfBusiness = ["Motor", "Motor Fleet", "Commercial Motor"];
    public static readonly string[] SubClassesOfBusiness = ["Private Car", "Commercial Vehicle", "Fleet", "Motor Trade", "Taxi / Private Hire"];
    public static readonly string[] Jurisdictions = ["England & Wales", "Scotland", "Northern Ireland", "Republic of Ireland"];
    public static readonly string[] Regions = ["UK", "UK Branch", "Ireland"];   // policy and address region (same list for now)
    public static readonly string[] PolicyTriggerDates = ["Date of Incident", "Instruction Date"];
    public static readonly string[] VehicleUses =
    [
        "Social, domestic & pleasure",
        "Social, domestic, pleasure & commuting",
        "Business use (class 1)",
        "Business use (class 2)",
        "Business use (class 3 / commercial travelling)",
        "Carriage of own goods",
        "Haulage / carriage of goods for hire and reward",
        "Hire and reward (passengers / taxi)",
        "Courier / delivery",
        "Motor trade",
    ];

    // Vehicle
    public static readonly string[] VehicleTypes = ["Car", "Van", "Pickup", "Minibus", "HGV", "Motorcycle", "Other"];
    public static readonly string[] FuelTypes = ["Petrol", "Diesel", "Hybrid", "Electric", "Other"];
    public static readonly string[] SecurityDevices = ["Immobiliser", "Alarm", "Alarm and immobiliser", "Steering lock"];

    // Address
    public static readonly string[] AddressLocationTypes = ["Billing", "Correspondence", "Instructing", "Depot"];

    // Person
    public static readonly string[] Titles = ["Mr", "Mrs", "Ms", "Miss", "Dr", "Mx"];
    public static readonly string[] VulnerabilityAdaptations = ["PreferredCommunicationMethod", "PreferredCommunicationFormat", "OtherRequirements"];
}
