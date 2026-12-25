namespace LifeSaver.Domain.EmergencyContacts;

public record EmergencyContact
{
    public required string Name { get; init; }

    public required string PhoneNumber { get; init; }

    public string? Relationship { get; init; }
}
