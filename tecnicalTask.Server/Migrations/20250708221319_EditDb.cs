using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace tecnicalTask.Server.Migrations
{
    /// <inheritdoc />
    public partial class EditDb : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Capacity",
                table: "Storages");

            migrationBuilder.DropColumn(
                name: "Location",
                table: "Storages");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<decimal>(
                name: "Capacity",
                table: "Storages",
                type: "decimal(18,2)",
                nullable: false,
                defaultValue: 0m);

            migrationBuilder.AddColumn<string>(
                name: "Location",
                table: "Storages",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");
        }
    }
}
