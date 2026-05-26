//DTO: define exactly what data is sent to and from the API. 
// What the client sends to login
public record LoginRequest(string Username, string Password);//A record is like a lightweight class — perfect for data that you just want to pass around.

// What the server sends back after login
public record LoginResponse(string Token, string Role, string FullName);

// What the client sends when posting feedback
public record CreateFeedbackRequest(string Type,string Target,string Content,int Rating);

// What the server sends back for each feedback — NOTE: no UserId, no name!
public record FeedbackResponseDto(int Id,string Type,string Target,string Content,int Rating,DateTime CreatedAt);
// UserId intentionally omitted — this is what keeps users anonymous