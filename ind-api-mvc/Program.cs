using ind_api_mvc;
using ind_api_mvc.Repositories;
using ind_api_mvc.Models;
using Microsoft.EntityFrameworkCore;
using Scalar.AspNetCore;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.Extensions.Options;
using ind_api_mvc.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services
.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
.AddJwtBearer(options =>
{
    options.Authority = builder.Configuration["Clerk:Authority"];
    options.TokenValidationParameters.ValidateAudience = false;
    options.MapInboundClaims = false;
});
builder.Services.AddAuthorization(options =>
{
    options.AddPolicy(
        "from-our-app",
    policy => policy.RequireClaim(
    "azp", builder.Configuration["Clerk:AuthorizedParty"]!));
    options.AddPolicy("is-admin", policy => policy.RequireClaim("role", "admin"));
});

builder.Services.AddControllersWithViews();
builder.Services.AddOpenApi();
builder.Services.AddScoped<CollectionsService>();
builder.Services.AddScoped<ICollectionRepository, Repo>();

builder.Services.AddSingleton<HttpClient>();

builder.Services.AddDbContext<CollectionContext>(options =>
    options.UseSqlServer(builder.Configuration["DB_CONNECTION_STRING"]));

builder.Services.AddCors(options =>
{
    options.AddPolicy("frontend", policy =>
        policy.WithOrigins(builder.Configuration["FRONTEND_URL"], "http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod());
});



var app = builder.Build();

app.UseAuthentication();
app.UseAuthorization();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<CollectionContext>();

    await db.Database.MigrateAsync();

    /*   if (!await db.Collections.AnyAsync())
      {
          db.Collections.Add(new Collection { UserName = "Ash" });
          await db.SaveChangesAsync();
      } */
}

if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    app.UseHsts();
}

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.MapScalarApiReference();
}

app.UseHttpsRedirection();
app.UseRouting();

app.UseCors("frontend");

app.UseAuthorization();

app.MapStaticAssets();

app.MapControllers();

app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}")
    .WithStaticAssets();

app.Run();