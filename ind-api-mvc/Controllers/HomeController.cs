using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using ind_api_mvc.Models;
using ind_api_mvc.Repositories;
using ind_api_mvc.Services;

namespace ind_api_mvc.Controllers;

public class HomeController : Controller
{

    readonly CollectionsService _service;

    public HomeController(CollectionsService service)
    {
        this._service = service;
    }

    public async Task<IActionResult> Index()
    {
        var collectedCards = await _service.GetAllCollectedCards();

        return View(collectedCards);
    }
}
