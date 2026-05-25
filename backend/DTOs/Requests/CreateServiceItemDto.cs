namespace backend.DTOs.Requests;

public class CreateServiceItemDto
{
    public string ServiceType { get; set; } = string.Empty;

    public string ServiceName { get; set; } = string.Empty;

    public string? Supplier { get; set; }

    public int Quantity { get; set; }

    public decimal UnitPrice { get; set; }

    public string? Note { get; set; }
}