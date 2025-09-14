namespace tecnicalTask.Server.Data
{
    public class Storage
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public ICollection<Product> Products { get; set; } = new List<Product>();
    }
}
