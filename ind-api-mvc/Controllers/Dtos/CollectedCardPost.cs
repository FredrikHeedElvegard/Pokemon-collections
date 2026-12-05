using System;

namespace ind_api_mvc.Controllers.Dtos;

public record CollectedCardPost(int CollectionId, string SetId, string CardId, string Condition, string Aqcuired);
