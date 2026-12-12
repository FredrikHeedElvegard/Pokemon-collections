using System;
using ind_api_mvc.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.Identity.Client;

namespace ind_api_mvc;

public class CollectionContext : DbContext
{
    public DbSet<Collection> Collections => Set<Collection>();
    public DbSet<Set> Sets => Set<Set>();
    public DbSet<Card> Cards => Set<Card>();
    public DbSet<CollectedCard> CollectedCards => Set<CollectedCard>();
    public CollectionContext(DbContextOptions<CollectionContext> opts) : base(opts) { }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Collection>()
        .HasIndex(c => c.OwnerId)
        .IsUnique();
    }
}
