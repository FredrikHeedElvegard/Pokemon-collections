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
                name: "CollectionID",
                table: "CollectedCards",
                type: "int",
                nullable: false,
                defaultValue: 0);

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
                name: "IX_CollectedCards_CollectionID",
                table: "CollectedCards",
                column: "CollectionID");

            migrationBuilder.AddForeignKey(
                name: "FK_CollectedCards_Collections_CollectionID",
                table: "CollectedCards",
                column: "CollectionID",
                principalTable: "Collections",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_CollectedCards_Collections_CollectionID",
                table: "CollectedCards");

            migrationBuilder.DropTable(
                name: "Collections");

            migrationBuilder.DropIndex(
                name: "IX_CollectedCards_CollectionID",
                table: "CollectedCards");

            migrationBuilder.DropColumn(
                name: "CollectionID",
                table: "CollectedCards");
        }
    }
}
