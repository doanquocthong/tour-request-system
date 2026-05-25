namespace backend.Entities;

public class ServiceItem
{
    public Guid Id { get; set; }

    public string ServiceType { get; set; } = string.Empty;

    public string ServiceName { get; set; } = string.Empty;

    public string? Supplier { get; set; }

    public int Quantity { get; set; }

    public decimal UnitPrice { get; set; }

    public decimal LineTotal { get; set; }

    public string? Note { get; set; }

    // Foreign key
    public Guid TourRequestId { get; set; }

    // Navigation property
    public TourRequest? TourRequest { get; set; }
}