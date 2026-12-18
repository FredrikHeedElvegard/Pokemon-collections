using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ind_api_mvc.Migrations
{
    /// <inheritdoc />
    public partial class AddIsPublicToCollections : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<bool>(
                name: "IsPublic",
                table: "Collections",
                type: "bit",
                nullable: false,
                defaultValue: false);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "IsPublic",
                table: "Collections");
        }
    }
}
