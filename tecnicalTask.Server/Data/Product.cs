namespace tecnicalTask.Server.Data
{
    public class Product
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public int SupplierId { get; set; }
        public Supplier Supplier { get; set; }
        public DateOnly DateMade { get; set; }
        public DateOnly ExpiresAt { get; set; }
        public int StorageId { get; set; }
        public Storage Storage { get; set; }
        public decimal Quantity { get; set; }
        public double Fresh
        {
            get
            {
                var today = DateOnly.FromDateTime(DateTime.Today);
                var totalDays = (ExpiresAt.DayNumber - DateMade.DayNumber);
                var remaingDays = (ExpiresAt.DayNumber - today.DayNumber);

                if (totalDays <= 0)
                    return 0;

                var percent = (double)remaingDays / totalDays * 100;

                return percent < 0 ? 0 : Math.Round(percent, 2);
            }
        }
    }
}
