using backend.DTOs.Requests;
using backend.DTOs.Responses;

namespace backend.Services;

public interface ITourRequestService
{
    Task<TourRequestDetailDto> CreateAsync(CreateTourRequestDto dto);

    Task<List<TourRequestListItemDto>> GetAllAsync();

    Task<TourRequestDetailDto?> GetByIdAsync(Guid id);
}