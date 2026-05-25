using backend.Enums;

namespace backend.DTOs.Requests;

public class CreateTourRequestDto
{
    public string TourName { get; set; } = string.Empty;

    public DateTime DepartureDate { get; set; }

    public string? PersonInCharge { get; set; }

    public TourType TourType { get; set; }

    public int GuestCount { get; set; }

    public List<CreateServiceItemDto> Services { get; set; } = [];
}