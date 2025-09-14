using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using tecnicalTask.Server.Data;
using tecnicalTask.Server.Models;

namespace tecnicalTask.Server.Controllers
{
    [ApiController]
    [Route("/api/filter")]
    public class FilterProductsCotroller : Controller
    {
        ApplicationDbContext _context;
        public FilterProductsCotroller(ApplicationDbContext context) 
        {
            _context = context;
        }

        [HttpPost("get-products-by-filter")]
        public async Task<IActionResult> GetProductsByFilter([FromBody] FilterProductModel filter)
        {
            var query = _context.Products
                .Include(p => p.Supplier)
                .Include(p => p.Storage)
                .AsQueryable();

            if (!string.IsNullOrEmpty(filter.NameProduct))
            {
                var lowerName = filter.NameProduct.ToLower();
                query = query.Where(p => p.Name.ToLower().Contains(lowerName));
            }
            if (!string.IsNullOrEmpty(filter.NameSupplier))
            {
                var lowerName = filter.NameSupplier.ToLower();
                query = query.Where(p => p.Supplier.Name.ToLower().Contains(lowerName));
            }
            if (!string.IsNullOrEmpty(filter.NumberStorage))
            {
                var lowerName = filter.NumberStorage.ToLower();
                query = query.Where(p => p.Storage.Name.ToLower().Contains(lowerName));
            }
            if (filter.MadeFrom.HasValue)
            {
                query = query.Where(p => p.DateMade >= filter.MadeFrom.Value);
            }
            if (filter.MadeTo.HasValue)
            {
                query = query.Where(p => p.DateMade <= filter.MadeTo.Value);
            }
            if (filter.ExpFrom.HasValue)
            {
                query = query.Where(p => p.ExpiresAt >= filter.ExpFrom.Value);
            }
            if (filter.ExpTo.HasValue)
            {
                query = query.Where(p => p.ExpiresAt <= filter.ExpTo.Value);
            }

            var products = await query.ToListAsync();
            var result = products.Select(p => new ProductDto
            {
                Name = p.Name,
                SupplierName = p.Supplier.Name,
                StorageName = p.Storage.Name,
                DateMade = p.DateMade,
                ExpiresAt = p.ExpiresAt,
                Quantity = (double)p.Quantity,
                Fresh = p.Fresh
            }).ToList();

            return Ok(new { result });
        }
    }
}
