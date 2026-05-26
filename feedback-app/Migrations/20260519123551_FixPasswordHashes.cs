using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace feedback_app.Migrations
{
    /// <inheritdoc />
    public partial class FixPasswordHashes : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 1,
                column: "PasswordHash",
                value: "$2a$11$ub0wdHgSh5n45xi/o2UCheGfH029o0skfdzqC2TVwS.SbX8LD1V.O");

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 2,
                column: "PasswordHash",
                value: "$2a$11$ub0wdHgSh5n45xi/o2UCheGfH029o0skfdzqC2TVwS.SbX8LD1V.O");

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 3,
                column: "PasswordHash",
                value: "$2a$11$SulNfJcYg/mH0sOs7MyutOU44KHiwi7kNhMqIx1Kwq8JenkyKKAqK");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 1,
                column: "PasswordHash",
                value: "$2a$11$5yMvCqvBWNKrT4rlOkbT4.Z1nNT1vVGHBwEb5RVxvKwFyOwWEXkbS");

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 2,
                column: "PasswordHash",
                value: "$2a$11$Q8GmBvHxT3YJm2KpLwXaVOuKfwGQZdV5NfHs1r2iRmF4tD3mXiKaK");

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 3,
                column: "PasswordHash",
                value: "$2a$11$Nm7kLpRqTYwJx9VzKoB8FOwz6OtFvJqVNgRdMsC3lH2pXiE5uWmGi");
        }
    }
}
