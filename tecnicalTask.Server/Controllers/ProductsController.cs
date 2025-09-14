using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using tecnicalTask.Server.Data;
using tecnicalTask.Server.Models;

namespace tecnicalTask.Server.Controllers
{
    [ApiController]
    [Route("/api/products")]
    public class ProductsController : Controller
    {
        ApplicationDbContext _context;
        public ProductsController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet("get-products")]
        public async Task<IActionResult> GetProducts()
        {
            var result = await _context.Products
                .Include(p => p.Supplier)
                .Include(p => p.Storage)
                .ToListAsync();
            var products = result.Select(p => new ProductDto
            {
                Id = p.Id,
                Name = p.Name,
                SupplierName = p.Supplier.Name,
                StorageName = p.Storage.Name,
                DateMade = p.DateMade,
                ExpiresAt = p.ExpiresAt,
                Quantity = (double)p.Quantity,
                Fresh = p.Fresh
            }).ToList();

            return Ok(new { products = products, totalCount = products.Count() });
        }

        [HttpPost("add-product")]
        public async Task<IActionResult> AddProduct([FromBody] ProductModel model)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var supplierExists = await _context.Suppliers.AnyAsync(s => s.Id == model.SupplierId);
            var storageExists = await _context.Storages.AnyAsync(s => s.Id == model.StorageId);

            if (!supplierExists || !storageExists)
                return BadRequest("Invalid SupplierId or StorageId");

            var product = new Product
            {
                Name = model.Name,
                SupplierId = model.SupplierId,
                DateMade = model.DateMade,
                ExpiresAt = model.ExpiresAt,
                StorageId = model.StorageId,
                Quantity = model.Quantity
            };

            _context.Products.Add(product);
            await _context.SaveChangesAsync();

            return Ok(new { message = $"Товар \"{product.Name}\" було додано успішно!" });
        }

        [HttpPost("edit-product")]
        public async Task<IActionResult> EditProduct([FromBody] EditProductModel model)
        {
            var product = await _context.Products.FindAsync(model.Id);
            if (product == null)
            {
                return NotFound();
            }

            if (!string.IsNullOrWhiteSpace(model.Name))
                product.Name = model.Name;

            if (model.SupplierId.HasValue)
                product.SupplierId = model.SupplierId.Value;

            if (model.StorageId.HasValue)
                product.StorageId = model.StorageId.Value;

            if (model.DateMade.HasValue)
                product.DateMade = model.DateMade.Value;

            if (model.ExpiresAt.HasValue)
                product.ExpiresAt = model.ExpiresAt.Value;

            if (model.Quantity.HasValue)
                product.Quantity = model.Quantity.Value;

            await _context.SaveChangesAsync();

            return Ok(new { message = $"\"{product.Name}\" було оновлено." });
        }

        [HttpPost("delete-product/{id}")]
        public async Task<IActionResult> DeleteProduct(int id)
        {
            var product = await _context.Products.FindAsync(id);
            if (product == null)
            {
                return NotFound(); 
            }
            _context.Products.Remove(product);
            await _context.SaveChangesAsync();

            return Ok(new { message = $"\"{product.Name}\" було видалено." });
        }

    }
}
