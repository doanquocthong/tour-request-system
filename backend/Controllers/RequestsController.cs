using backend.DTOs.Requests;
using backend.Services;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers;

[ApiController]
[Route("api/requests")]
public class RequestsController(ITourRequestService service) : ControllerBase {
    private readonly ITourRequestService _service = service;

    [HttpPost]
    public async Task<IActionResult> Create (CreateTourRequestDto dto) {
        var result = await _service.CreateAsync(dto);

        return CreatedAtAction(
            nameof(GetById),
            new { id = result.Id },
            result
        );
    }

    [HttpGet]
    public async Task<IActionResult> GetAll() {
        var result = await _service.GetAllAsync();

        return Ok(result);
    }

    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetById(Guid id) {
        var result = await _service.GetByIdAsync(id);

        if (result == null)
        {
            return NotFound();
        }

        return Ok(result);
    }
}