using backend.DTOs.Requests;
using backend.Enums;
using FluentValidation;

namespace backend.Validators;

public class CreateTourRequestValidator
    : AbstractValidator<CreateTourRequestDto>
{
    public CreateTourRequestValidator()
    {
        RuleFor(x => x.TourName)
            .NotEmpty()
            .WithMessage("Tên tour không được để trống.");

        RuleFor(x => x.DepartureDate)
            .NotEmpty()
            .WithMessage("Ngày khởi hành không được để trống.");

        RuleFor(x => x.TourType)
            .IsInEnum()
            .WithMessage("Loại tour không hợp lệ.");

        RuleFor(x => x.GuestCount)
            .GreaterThan(0)
            .WithMessage("Số lượng khách phải lớn hơn 0.");

        RuleFor(x => x.Services)
            .NotEmpty()
            .WithMessage("Phải có ít nhất một dịch vụ.");

        RuleForEach(x => x.Services)
            .SetValidator(new CreateServiceItemValidator());
    }
}