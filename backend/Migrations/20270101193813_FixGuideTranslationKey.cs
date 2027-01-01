using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Ortopedia.Api.Migrations
{
    /// <inheritdoc />
    public partial class FixGuideTranslationKey : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_GuideTranslations_Guides_GuideId",
                table: "GuideTranslations");

            migrationBuilder.AlterColumn<int>(
                name: "GuideId",
                table: "GuideTranslations",
                type: "integer",
                nullable: false,
                defaultValue: 0,
                oldClrType: typeof(int),
                oldType: "integer",
                oldNullable: true);

            migrationBuilder.AddForeignKey(
                name: "FK_GuideTranslations_Guides_GuideId",
                table: "GuideTranslations",
                column: "GuideId",
                principalTable: "Guides",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_GuideTranslations_Guides_GuideId",
                table: "GuideTranslations");

            migrationBuilder.AlterColumn<int>(
                name: "GuideId",
                table: "GuideTranslations",
                type: "integer",
                nullable: true,
                oldClrType: typeof(int),
                oldType: "integer");

            migrationBuilder.AddForeignKey(
                name: "FK_GuideTranslations_Guides_GuideId",
                table: "GuideTranslations",
                column: "GuideId",
                principalTable: "Guides",
                principalColumn: "Id");
        }
    }
}
