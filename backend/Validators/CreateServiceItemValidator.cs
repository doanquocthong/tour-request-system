using backend.DTOs.Requests;
using FluentValidation;

namespace backend.Validators;

public class CreateServiceItemValidator
    : AbstractValidator<CreateServiceItemDto>
{
    public CreateServiceItemValidator()
    {
        RuleFor(x => x.ServiceType)
            .NotEmpty()
            .WithMessage("Loại dịch vụ không được để trống.");

        RuleFor(x => x.ServiceName)
            .NotEmpty()
            .WithMessage("Tên dịch vụ không được để trống.");

        RuleFor(x => x.Quantity)
            .GreaterThan(0)
            .WithMessage("Số lượng phải lớn hơn 0.");

        RuleFor(x => x.UnitPrice)
            .GreaterThan(0)
            .WithMessage("Đơn giá phải lớn hơn 0.");
    }
}