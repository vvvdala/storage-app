namespace tecnicalTask.Server.Models
{
    public class FilterProductModel
    {
        public string? NameProduct { get; set; }
        public string? NameSupplier { get; set; }
        public string? NumberStorage { get; set; }
        public DateOnly? MadeFrom { get; set; }
        public DateOnly? MadeTo { get; set; }
        public DateOnly? ExpFrom { get; set; }
        public DateOnly? ExpTo { get; set; }

    }
}
