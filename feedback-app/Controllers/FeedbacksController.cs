using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using FeedbackApp.Data;
using FeedbackApp.Models;

[ApiController]
[Route("api/feedbacks")]
public class FeedbacksController : ControllerBase
{
    private readonly AppDbContext _db;

    public FeedbacksController(AppDbContext db){//constructor
        _db = db;
    } 

    // GET /api/feedbacks. anyone logged in can read all feedback
    [HttpGet]
    [Authorize] // Requires a valid JWT token
    public IActionResult GetAll([FromQuery] string? type)
    {
        // Start with all feedbacks, optionally filter by type
        var query = _db.Feedbacks.AsQueryable();
        if (!string.IsNullOrEmpty(type))
            query = query.Where(f => f.Type == type);

        // Project to DTO. we DROP UserId for anonymity
        var result = query
            .OrderByDescending(f => f.CreatedAt)
            .Select(f => new FeedbackResponseDto(
                f.Id, f.Type, f.Target, f.Content, f.Rating, f.CreatedAt //no userid cause anonymous
            ))
            .ToList();//firing the sql query and getting the results as a list in memory

        return Ok(result);
    }

    //POST /api/feedbacks. only students can post
    [HttpPost]
    [Authorize(Roles = "student")]
    public IActionResult Create([FromBody] CreateFeedbackRequest request) //
    {
        if (string.IsNullOrWhiteSpace(request.Content))
            return BadRequest(new { message = "Feedback content cannot be empty." });

        if (request.Rating < 1 || request.Rating > 5)
            return BadRequest(new { message = "Rating must be between 1 and 5." });

        // Extract the student's ID from the JWT token. this is how we link the feedback to a user WITHOUT exposing it in responses
        var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

        var feedback = new Feedback
        {
            Type = request.Type,
            Target = request.Target,
            Content = request.Content.Trim(),
            Rating = request.Rating,
            UserId = userId,         //Stored in DB
            CreatedAt = DateTime.UtcNow
        };

        _db.Feedbacks.Add(feedback);
        _db.SaveChanges();

        // Return the DTO (without UserId) so the client never sees who posted
        return CreatedAtAction(nameof(GetAll), new FeedbackResponseDto(
            feedback.Id, feedback.Type, feedback.Target,
            feedback.Content, feedback.Rating, feedback.CreatedAt
        ));
    }

    // DELETE /api/feedbacks/{id}
    [HttpDelete("{id}")]
    [Authorize(Roles = "admin")] //JWT must contain Role = "admin"
    public IActionResult Delete(int id)
    {
        var feedback = _db.Feedbacks.Find(id);
        if (feedback == null)
            return NotFound(new { message = "Feedback not found." });

        _db.Feedbacks.Remove(feedback);
        _db.SaveChanges();
        return NoContent(); //204 success, no body needed
    }
}