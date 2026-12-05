using System;

namespace ind_api_mvc.Controllers.Dtos;

public record CollectedCardPost(int CollectionId, string aqcuired, string condition, string cardId);
