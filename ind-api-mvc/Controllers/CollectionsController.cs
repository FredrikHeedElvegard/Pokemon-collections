using System.Security.Claims;
using ind_api_mvc.Repositories;
using ind_api_mvc.Dtos;
using ind_api_mvc.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.ActionConstraints;
using ind_api_mvc.Services;

namespace ind_api_mvc.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CollectionsController : ControllerBase
    {
        readonly CollectionsService _service;
        readonly HttpClient tcgdexClient;

        public CollectionsController(CollectionsService service, HttpClient tcgdexClient)
        {
            this._service = service;
            this.tcgdexClient = tcgdexClient;
        }

        [HttpGet("{userName}")]
        [Authorize("from-our-app")]
        public async Task<ActionResult<CollectedCardListItem[]>> GetCollection(string userName)
        {
            var userId = User.FindFirstValue("sub");
            if (userId == null)
                return NotFound();

            var collection = await _service.GetCollection(userId, userName);

            return collection.CollectedCards
            .Select(c => new CollectedCardListItem(c.Card.Name, c.Card.ImgUrl, c.Card.SetId, c.Condition, c.Acquired))
            .ToArray();
        }

        [HttpPost]
        [Authorize("from-our-app")]
        public async Task<IActionResult> PostCard(CollectedCardPost post)
        {
            var userId = User.FindFirstValue("sub");
            if (userId == null)
                return NotFound();


            TcgdexCard? card = await tcgdexClient
            .GetFromJsonAsync<TcgdexCard>($"https://api.tcgdex.net/v2/en/cards/{post.CardId}");
            if (card == null)
                return NotFound();


            CollectedCard? collectedCard = await _service.AddCollectedCard(userId!, post, card);
            if (collectedCard == null)
                return NotFound();

            return Created();
        }

        [HttpGet("admin-only")]
        [Authorize("is-admin")]
        public IActionResult AdminOnly() => Ok(new { Message = "Admins only" });

        [HttpDelete("{id}")]
        public IActionResult Delete(string id)
        {
            /*  if (!int.TryParse(id, out int idNumber))
                 return NotFound();

             if (idNumber < 0 || idNumber >= repo.cards.Count)
                 return NotFound();

             repo.RemoveAt(idNumber);

             return NoContent(); */
            throw new NotImplementedException();
        }

        /*     [HttpPatch("{id}")]
            public ActionResult<CollectedCardResponse> PatchCard(string id, PatchValues patchValues)
            {
                 if (!int.TryParse(id, out int idNumber))
                     return NotFound();

                 if (idNumber < 0 || idNumber >= repo.cards.Count)
                     return NotFound();

                 var updatedCard = repo.UpdateCard(idNumber, patchValues);

                 return Ok(updatedCard);
                throw new NotImplementedException();
            } */
    }

}
