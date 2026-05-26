using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using FeedbackApp.Data;

[ApiController] //tells ASP.NET Core that this class is an API controller.
[Route("api/auth")]//for base url
public class AuthController : ControllerBase // controller base: built-in ASP.NET Core class that gives you http helper methods like Ok(), Unauthorized(), BadRequest(), and access to HttpContext
{
    private readonly AppDbContext _db;//variable that holds db connection
    private readonly IConfiguration _config; // variable that holds access to appsettings,json

    public AuthController(AppDbContext db, IConfiguration config) //constructor
    {
        _db = db;
        _config = config;
    }

    [HttpPost("login")]
    public IActionResult Login([FromBody] LoginRequest request)
    {
        //Find the user by username
        var user = _db.Users.FirstOrDefault(u => u.Username == request.Username);

        //Verify the password against the stored BCrypt hash
        if (user == null || !BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash))
            return Unauthorized(new { message = "Invalid username or password." });

        //Create JWT claims. Role claim is critical for authorization
        var claims = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),//stores the user id as a string
            new Claim(ClaimTypes.Role, user.Role),//stores student or admin role
            new Claim("fullName", user.FullName)//custom claim storing the users full name, which can be used in the frontend to display the user's name after login
        };

        //Sign the token with the secret key from appsettings.json
        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_config["Jwt:Key"]!));
        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);
        var token = new JwtSecurityToken( //building the token with issuer, audience, claims, expiry, and signing credentials
            issuer: _config["Jwt:Issuer"], //who createn the token
            audience: _config["Jwt:Audience"],//who the token is for
            claims: claims,//the data we want to include in the token
            expires: DateTime.UtcNow.AddHours(8),//when the token should expire
            signingCredentials: creds //how to sign the token to ensure its integrity and authenticity
        );

        return Ok(new LoginResponse(new JwtSecurityTokenHandler().WriteToken(token),user.Role,user.FullName));
    }
    
}