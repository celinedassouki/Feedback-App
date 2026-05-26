using Microsoft.EntityFrameworkCore;
using FeedbackApp.Models;

namespace FeedbackApp.Data
{
    public class AppDbContext : DbContext //means appdb context inherits everything from db context
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }//constructor

        // These two lines tell EF Core to create a Users table and a Feedbacks table
        public DbSet<User> Users { get; set; }
        public DbSet<Feedback> Feedbacks { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
    modelBuilder.Entity<User>().HasData(
        new User
        {
            Id           = 1,
            Username     = "student1",
            PasswordHash = "$2a$11$ub0wdHgSh5n45xi/o2UCheGfH029o0skfdzqC2TVwS.SbX8LD1V.O",
            Role         = "student",
            FullName     = "Ali Hassan"
        },
        new User
        {
            Id           = 2,
            Username     = "student2",
            PasswordHash = "$2a$11$ub0wdHgSh5n45xi/o2UCheGfH029o0skfdzqC2TVwS.SbX8LD1V.O",
            Role         = "student",
            FullName     = "Sara Khoury"
        },
        new User
        {
            Id           = 3,
            Username     = "admin",
            PasswordHash = "$2a$11$SulNfJcYg/mH0sOs7MyutOU44KHiwi7kNhMqIx1Kwq8JenkyKKAqK",
            Role         = "admin",
            FullName     = "Administrator"
        }
    );
    }
    }
}