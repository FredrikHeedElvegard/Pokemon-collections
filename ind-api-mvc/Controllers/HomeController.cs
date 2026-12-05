using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using ind_api_mvc.Models;
using ind_api_mvc.Controllers.Data;

namespace ind_api_mvc.Controllers;

public class HomeController : Controller
{

    readonly Repo repo;

    public HomeController(Repo repo)
    {
        this.repo = repo;
    }

    public async Task<IActionResult> Index()
    {
        var collectedCards = await repo.GetAllCollectedCards();

        return View(collectedCards);
    }
}
