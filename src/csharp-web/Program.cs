using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/", () => "Finance audit service Web Service");

app.MapGet("/api/data", (HttpContext context) => {
    // Potential XSS vulnerability for testing
    var userInput = context.Request.Query["search"];
    return Results.Content($"<html><body>Search results for: {userInput}</body></html>", "text/html");
});

app.MapPost("/api/process", async (HttpContext context) => {
    // Insecure deserialization pattern for testing
    var body = await new StreamReader(context.Request.Body).ReadToEndAsync();
    return Results.Ok(new { processed = body });
});

app.Run();
