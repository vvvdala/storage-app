namespace tecnicalTask.Server.Models
{
    public class ProductDto
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string SupplierName { get; set; }
        public string StorageName { get; set; }
        public DateOnly DateMade { get; set; }
        public DateOnly ExpiresAt { get; set; }
        public double Quantity { get; set; }
        public double Fresh { get; set; }
    }
}
