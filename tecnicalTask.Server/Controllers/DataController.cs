using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using tecnicalTask.Server.Data;
using tecnicalTask.Server.Models;

namespace tecnicalTask.Server.Controllers
{
    [ApiController]
    [Route("/api/data")]
    public class DataController : Controller
    {
        ApplicationDbContext _context;
        private readonly UserManager<ApplicationUser> _userManager;
        public DataController(ApplicationDbContext context, UserManager<ApplicationUser> userManager)
        {
            _context = context;
            _userManager = userManager;
        }

        [HttpGet("get-suppliers")]
        public async Task<IActionResult> GetSuppliers()
        {
            var suppliers = await _context.Suppliers.ToListAsync();
            return Ok(new { suppliers });
        }

        [HttpGet("get-storages")]
        public async Task<IActionResult> GetStorages()
        {
            var storages = await _context.Storages.ToListAsync();
            return Ok(new { storages });
        }

        [HttpGet("get-users")]
        public async Task<IActionResult> GetUsers()
        {
            var users = await _userManager.Users
                .Select(u => new { 
                    u.Id, 
                    u.UserName,
                    u.FirstName,
                    u.LastName,
                })
                .ToListAsync();

            return Ok(new { users });
        }

        [HttpPost("delete-user/{id}")]
        public async Task<IActionResult> DeleteUser(string id)
        {
            var user = await _userManager.FindByIdAsync(id);
            if (user == null)
            {
                return NotFound();
            }
            var result = await _userManager.DeleteAsync(user);
            if (!result.Succeeded)
            {
                return BadRequest(new { error = "Помилка при видаленні користувача." });
            }

            return Ok(new { message = $"\"{user.UserName}\" було видалено." });
        }

        [HttpPost("add-storage")]
        public async Task<IActionResult> AddStorage([FromBody] StorageModel model)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var exists = await _context.Storages.AnyAsync(s => s.Name == model.Name);
            if (exists)
            {
                return Ok(new { message = $"Склад \"{model.Name}\" вже існує." });
            }

            var storage = new Storage
            {
                Name = model.Name,
            };

            _context.Storages.Add(storage);
            await _context.SaveChangesAsync();

            return Ok(new { message = $"Склад \"{storage.Name}\" було додано успішно!" });
        }

        [HttpPost("add-supplier")]
        public async Task<IActionResult> AddSupplier([FromBody] SupplierModel model)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var exists = await _context.Suppliers.AnyAsync(s => s.Name == model.Name);
            if (exists)
            {
                return Ok(new { message = $"Постачальник \"{model.Name}\" вже існує." });
            }

            var supplier = new Supplier
            {
                Name = model.Name,
                ContactName = model.ContactName,
                Phone = model.Phone,
                Email = model.Email,
                Address = model.Address,
            };

            _context.Suppliers.Add(supplier);
            await _context.SaveChangesAsync();

            return Ok(new { message = $"Постачальник \"{supplier.Name}\" було додано успішно!" });
        }
    }
}
