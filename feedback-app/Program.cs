using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using FeedbackApp.Data;

var builder = WebApplication.CreateBuilder(args);

//database
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("Default")
        ?? "Data Source=unifeedback.db"));

//jwt reading from appsettings.json
var jwtKey = builder.Configuration["Jwt:Key"]
    ?? throw new InvalidOperationException("JWT Key is missing from appsettings.json");

builder.Services.AddAuthentication(options =>
{
    // Set JWT Bearer as the default scheme for both
    // authenticating requests and handling 401 challenges
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme    = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer           = true,
        ValidateAudience         = true,
        ValidateLifetime         = true,   //rejects expired tokens
        ValidateIssuerSigningKey = true,   //verifies the token wasn't tampered with
        ValidIssuer              = builder.Configuration["Jwt:Issuer"],
        ValidAudience            = builder.Configuration["Jwt:Audience"],
        IssuerSigningKey         = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey)),
        ClockSkew                = TimeSpan.Zero  // no grace period. token expires exactly on time
    };
});

//authorization
builder.Services.AddAuthorization();

//cors 
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReact", policy =>
    {
        policy
            .WithOrigins(
                "http://localhost:5173",   //Vite default port
                "http://localhost:3000"    //Create React App default port
            )
            .AllowAnyHeader()   //allow Content-Type, Authorization, etc.
            .AllowAnyMethod();  //allow GET, POST, DELETE, etc.
    });
});

//controllers
builder.Services.AddControllers();

//build the app
var app = builder.Build();

//auto-migration: applies any pending migrations to the database on startup
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();//gets an instance of a db context.
    // Applies all migrations that haven't been applied yet.
    db.Database.Migrate();
}

// Apply the CORS policy defined above.
app.UseCors("AllowReact");

// Reads the JWT token from the Authorization header and
// sets HttpContext.User so controllers know who is calling.
app.UseAuthentication();

// Checks [Authorize] attributes — returns 403 if the user doesn't have the required role.
app.UseAuthorization();

// Maps incoming requests to the correct controller action based on the route (e.g. GET /api/feedbacks → FeedbacksController.GetAll)
app.MapControllers();

app.Run();
