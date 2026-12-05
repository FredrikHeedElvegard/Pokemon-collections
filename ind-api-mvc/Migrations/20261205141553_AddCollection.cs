using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ind_api_mvc.Migrations
{
    /// <inheritdoc />
    public partial class AddCollection : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "CollectionId",
                table: "CollectedCards",
                type: "int",
                nullable: true);

            migrationBuilder.CreateTable(
                name: "Collections",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    UserName = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Collections", x => x.Id);
                });

            migrationBuilder.CreateIndex(
                name: "IX_CollectedCards_CollectionId",
                table: "CollectedCards",
                column: "CollectionId");

            migrationBuilder.AddForeignKey(
                name: "FK_CollectedCards_Collections_CollectionId",
                table: "CollectedCards",
                column: "CollectionId",
                principalTable: "Collections",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_CollectedCards_Collections_CollectionId",
                table: "CollectedCards");

            migrationBuilder.DropTable(
                name: "Collections");

            migrationBuilder.DropIndex(
                name: "IX_CollectedCards_CollectionId",
                table: "CollectedCards");

            migrationBuilder.DropColumn(
                name: "CollectionId",
                table: "CollectedCards");
        }
    }
}
