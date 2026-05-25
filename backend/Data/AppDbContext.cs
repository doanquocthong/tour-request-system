using backend.Entities;
using Microsoft.EntityFrameworkCore;

namespace backend.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<TourRequest> TourRequests => Set<TourRequest>();

    public DbSet<ServiceItem> ServiceItems => Set<ServiceItem>();

    protected override void OnModelCreating(ModelBuilder modelBuilder) {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<TourRequest>()
            .HasMany(x => x.Services)
            .WithOne(x => x.TourRequest)
            .HasForeignKey(x => x.TourRequestId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}