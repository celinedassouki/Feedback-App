namespace FeedbackApp.Models
{
    public class User
    {
        public int Id { get; set; }
        public string Username { get; set; } = string.Empty;//the value can be read or written, and the default value is an empty string
        public string PasswordHash { get; set; } = string.Empty;
        public string Role { get; set; } = "student"; // "student" or "admin"
        public string FullName { get; set; } = string.Empty;
    }
}