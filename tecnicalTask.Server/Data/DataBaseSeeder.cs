namespace tecnicalTask.Server.Data
{
    public class DataBaseSeeder
    {
        private readonly ApplicationDbContext _context;

        public DataBaseSeeder(ApplicationDbContext context)
        {
            _context = context;
        }

        public void Seed()
        {
            if (_context.Storages.Any())
                return;

            var storages = new List<Storage>();

            var letters = new[] { 'A', 'B', 'C', 'D', 'E', 'F' };
            var numbers = new[] { 1, 2, 3, 4 };


            foreach (var letter in letters)
            {
                foreach (var number in numbers)
                {
                    storages.Add(new Storage
                    {
                        Name = $"{letter}{number}"
                    });
                }
            }

            var suppliers = new List<Supplier>
{
    new Supplier
    {
        Name = "FreshFarm Ltd.",
        ContactName = "Олександр Коваленко",
        Phone = "+380 50 123 4567",
        Email = "contact@freshfarm.com.ua",
        Address = "вул. Одеська, 12, Київ"
    },
    new Supplier
    {
        Name = "Green Valley Supplies",
        ContactName = "Марія Іванова",
        Phone = "+380 67 234 5678",
        Email = "info@greenvalley.ua",
        Address = "просп. Перемоги, 45, Харків"
    },
    new Supplier
    {
        Name = "Organic Goods Co.",
        ContactName = "Петро Смирнов",
        Phone = "+380 63 345 6789",
        Email = "sales@organicgoods.com",
        Address = "вул. Сумська, 78, Львів"
    },
    new Supplier
    {
        Name = "Healthy Harvest",
        ContactName = "Ірина Литвин",
        Phone = "+380 66 456 7890",
        Email = "support@healthyharvest.ua",
        Address = "вул. Хрещатик, 10, Одеса"
    },
    new Supplier
    {
        Name = "Natural Choice Ltd.",
        ContactName = "Вікторія Кравець",
        Phone = "+380 95 567 8901",
        Email = "contact@naturalchoice.ua",
        Address = "вул. Дерибасівська, 22, Дніпро"
    }
};

            _context.Storages.AddRange(storages);
            _context.Suppliers.AddRange(suppliers);
            _context.SaveChanges();

            var rnd = new Random();

            var productNames = new[]
            {
        "Молоко", "Хліб", "Яблука", "Картопля", "Морква",
        "Кефір", "Сир", "Йогурт", "Вершкове масло", "Яйця",
        "Цукор", "Сіль", "Чай", "Кава", "Мед",
        "Томатний соус", "Олія", "Макарони", "Рис", "Гречка"
    };

            var products = new List<Product>();

            for (int i = 0; i < 20; i++)
            {
                var product = new Product
                {
                    Name = productNames[i],
                    SupplierId = suppliers[rnd.Next(suppliers.Count)].Id,
                    StorageId = storages[rnd.Next(storages.Count)].Id,
                    Quantity = Math.Round((decimal)(rnd.NextDouble() * 100), 2),
                    DateMade = DateOnly.FromDateTime(DateTime.Today.AddDays(-rnd.Next(1, 30))),
                    ExpiresAt = DateOnly.FromDateTime(DateTime.Today.AddDays(rnd.Next(1, 60)))
                };

                products.Add(product);
            }

            _context.Products.AddRange(products);
            _context.SaveChanges();
        }

    }
}
