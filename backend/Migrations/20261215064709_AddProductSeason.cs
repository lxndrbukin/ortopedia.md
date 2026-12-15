using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Ortopedia.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddProductSeason : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Season",
                table: "Products",
                type: "text",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Season",
                table: "Products");
        }
    }
}
