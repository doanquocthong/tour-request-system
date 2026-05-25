using backend.Enums;

namespace backend.DTOs.Responses;

public class TourRequestDetailDto
{
    public Guid Id { get; set; }

    public string TourName { get; set; } = string.Empty;

    public DateTime DepartureDate { get; set; }

    public string? PersonInCharge { get; set; }

    public TourType TourType { get; set; }

    public int GuestCount { get; set; }

    public decimal TotalCost { get; set; }

    public RequestStatus Status { get; set; }

    public DateTime CreatedAt { get; set; }

    public List<ServiceItemDto> Services { get; set; } = [];

    public List<string> Warnings { get; set; } = [];
}