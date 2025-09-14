namespace tecnicalTask.Server.Models
{
    public class ProductModel
    {
        public string Name { get; set; }
        public int SupplierId { get; set; }
        public DateOnly DateMade { get; set; }
        public DateOnly ExpiresAt { get; set; }
        public int StorageId { get; set; }
        public decimal Quantity { get; set; }
    }
}
