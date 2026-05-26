namespace FeedbackApp.Models
{
    public class Feedback
    {
        public int Id { get; set; }
        public string Type { get; set; } = string.Empty; //"course" or "professor"
        public string Target { get; set; } = string.Empty;//course/professor name
        public string Content { get; set; } = string.Empty;
        public int Rating { get; set; }// 1 to 5
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;//sets it automatically to right now

        // Foreign key — links feedback to whoever posted it
        public int UserId { get; set; }
        public User User { get; set; } = null!;
    }
}