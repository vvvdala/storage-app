using tecnicalTask.Server.Data;

namespace tecnicalTask.Server.Models
{
    public class EditProductModel
    {
        public int Id { get; set; }
        public string? Name { get; set; }
        public int? SupplierId { get; set; }
        public int? StorageId { get; set; }
        public DateOnly? DateMade { get; set; }
        public DateOnly? ExpiresAt { get; set; }
        public decimal? Quantity { get; set; }
    }
}
