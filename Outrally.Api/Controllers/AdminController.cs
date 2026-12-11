using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Outrally.Infrastructure;

[ApiController]
[Route("api/admin")]
[Authorize(Roles = "AD")]
public class AdminController : ControllerBase
{
    private readonly UserManager<ApplicationUser> _userManager;

    public AdminController(UserManager<ApplicationUser> userManager)
    {
        _userManager = userManager;
    }

    [HttpGet("users")]
    public IActionResult GetUsers()
    {
        var users = _userManager.Users
            .Select(u => new { u.Id, u.UserName, u.Email, u.FirstName, u.LastName, u.Role, u.IsActive })
            .OrderBy(u => u.UserName)
            .ToList();
        return Ok(users);
    }

    [HttpPut("users/{id}/role")]
    public async Task<IActionResult> ChangeRole(string id, [FromBody] ChangeRoleRequest req)
    {
        var user = await _userManager.FindByIdAsync(id);
        if (user is null) return NotFound();

        var validTransitions = new Dictionary<UserRole, UserRole[]>
        {
            [UserRole.OE] = [UserRole.TL],
            [UserRole.TL] = [UserRole.AD],
        };

        if (!validTransitions.TryGetValue(user.Role, out var allowed) || !allowed.Contains(req.NewRole))
            return BadRequest(new { message = $"Cannot change role from {user.Role} to {req.NewRole}." });

        user.Role = req.NewRole;
        var result = await _userManager.UpdateAsync(user);
        if (!result.Succeeded) return BadRequest(result.Errors);

        return Ok(new { user.Id, user.UserName, user.Role });
    }

    [HttpPut("users/{id}/deactivate")]
    public Task<IActionResult> Deactivate(string id) => SetActive(id, false);

    [HttpPut("users/{id}/reactivate")]
    public Task<IActionResult> Reactivate(string id) => SetActive(id, true);

    private async Task<IActionResult> SetActive(string id, bool active)
    {
        var callerId = User.FindFirstValue(ClaimTypes.NameIdentifier) ?? User.FindFirstValue("sub");
        if (!active && callerId == id)
            return BadRequest(new { message = "You cannot deactivate your own account." });

        var user = await _userManager.FindByIdAsync(id);
        if (user is null) return NotFound();

        user.IsActive = active;
        var result = await _userManager.UpdateAsync(user);
        if (!result.Succeeded) return BadRequest(result.Errors);

        return Ok(new { user.Id, user.UserName, user.IsActive });
    }
}

public record ChangeRoleRequest(UserRole NewRole);