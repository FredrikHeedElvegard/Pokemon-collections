using System.Runtime.CompilerServices;
using ind_api_mvc.Controllers.Data;
using ind_api_mvc.Models;
using ind_api_mvc.Models.External;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace ind_api_mvc.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CollectionsController : ControllerBase
    {
        readonly Repo repo;
        readonly HttpClient tcgdexClient;

        public CollectionsController(Repo repo, HttpClient tcgdexClient)
        {
            this.repo = repo;
            this.tcgdexClient = tcgdexClient;
        }


        [HttpPost("{id}")]
        public async Task<ActionResult<CollectedCard>> PostCard(string id, PatchValues patchValues)
        {
            TcgdexCard card = await tcgdexClient.GetFromJsonAsync<TcgdexCard>($"https://api.tcgdex.net/v2/en/cards/{id}");

            var collectedCard = new CollectedCard(new StaticValues(card.Name, card.Image), patchValues);

            repo.Add(collectedCard);

            return CreatedAtAction("Somehting", collectedCard);
        }

        [HttpDelete("{id}")]
        public IActionResult Delete(string id)
        {
            if (!int.TryParse(id, out int idNumber))
                return NotFound();

            if (idNumber < 0 || idNumber >= repo.cards.Count)
                return NotFound();


            repo.RemoveAt(idNumber);

            return NoContent();
        }

        [HttpPatch("{id}")]
        public ActionResult<CollectedCard> PatchCard(string id, PatchValues patchValues)
        {
                 if (!int.TryParse(id, out int idNumber))
                return NotFound();

            if (idNumber < 0 || idNumber >= repo.cards.Count)
                return NotFound();

            var updatedCard = repo.UpdateCard(idNumber, patchValues);

            return Ok(updatedCard);
        }
    }
    


    
}
