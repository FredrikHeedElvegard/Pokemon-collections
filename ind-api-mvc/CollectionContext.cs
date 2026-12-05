using System;
using Microsoft.EntityFrameworkCore;

namespace ind_api_mvc;

public class CollectionContext : DbContext
{

    public CollectionContext(DbContextOptions<CollectionContext> opts) : base(opts) { }
}
