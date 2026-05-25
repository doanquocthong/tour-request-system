using backend.Data;
using backend.DTOs.Requests;
using backend.DTOs.Responses;
using backend.Entities;
using backend.Enums;
using Microsoft.EntityFrameworkCore;

namespace backend.Services;

public class TourRequestService : ITourRequestService
{
    private readonly AppDbContext _context;

    public TourRequestService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<TourRequestDetailDto> CreateAsync(
        CreateTourRequestDto dto
    )
    {
        var warnings = new List<string>();

        var services = dto.Services.Select(x =>
        {
            var lineTotal = x.Quantity * x.UnitPrice;

            return new ServiceItem
            {
                Id = Guid.NewGuid(),
                ServiceType = x.ServiceType,
                ServiceName = x.ServiceName,
                Supplier = x.Supplier,
                Quantity = x.Quantity,
                UnitPrice = x.UnitPrice,
                LineTotal = lineTotal,
                Note = x.Note
            };
        }).ToList();

        var totalCost = services.Sum(x => x.LineTotal);

        var status =
            totalCost > 100_000_000
                ? RequestStatus.PendingManagerApproval
                : RequestStatus.Accepted;

        if (
            dto.TourType == TourType.MICE
            && dto.GuestCount < 10
        )
        {
            warnings.Add(
                "Tour MICE thông thường cần ít nhất 10 người."
            );
        }

        var entity = new TourRequest
        {
            Id = Guid.NewGuid(),
            TourName = dto.TourName,
            DepartureDate = dto.DepartureDate,
            PersonInCharge = dto.PersonInCharge,
            TourType = dto.TourType,
            GuestCount = dto.GuestCount,
            TotalCost = totalCost,
            Status = status,
            Services = services
        };

        _context.TourRequests.Add(entity);

        await _context.SaveChangesAsync();

        return MapToDetailDto(entity, warnings);
    }

    public async Task<List<TourRequestListItemDto>> GetAllAsync() {
        return await _context.TourRequests
            .OrderByDescending(x => x.CreatedAt)
            .Select(x => new TourRequestListItemDto {
                Id = x.Id,
                TourName = x.TourName,
                DepartureDate = x.DepartureDate,
                TourType = x.TourType,
                GuestCount = x.GuestCount,
                TotalCost = x.TotalCost,
                Status = x.Status,
                CreatedAt = x.CreatedAt
            })
            .ToListAsync();
    }

    public async Task<TourRequestDetailDto?> GetByIdAsync(Guid id) {
        var entity = await _context.TourRequests
            .Include(x => x.Services)
            .FirstOrDefaultAsync(x => x.Id == id);

        if (entity == null) {
            return null;
        }
        return MapToDetailDto(entity);
    }

    private static TourRequestDetailDto MapToDetailDto (TourRequest entity, List<string>? warnings = null) {
        return new TourRequestDetailDto {
            Id = entity.Id,
            TourName = entity.TourName,
            DepartureDate = entity.DepartureDate,
            PersonInCharge = entity.PersonInCharge,
            TourType = entity.TourType,
            GuestCount = entity.GuestCount,
            TotalCost = entity.TotalCost,
            Status = entity.Status,
            CreatedAt = entity.CreatedAt,
            Warnings = warnings??  [],

            Services = [.. entity.Services.Select(x =>
                new ServiceItemDto
                {
                    ServiceType = x.ServiceType,
                    ServiceName = x.ServiceName,
                    Supplier = x.Supplier,
                    Quantity = x.Quantity,
                    UnitPrice = x.UnitPrice,
                    LineTotal = x.LineTotal,
                    Note = x.Note
                }
            )]
        };
    }
}