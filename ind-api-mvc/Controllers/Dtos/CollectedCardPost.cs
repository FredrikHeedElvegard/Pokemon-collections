using System;

namespace ind_api_mvc.Controllers.Dtos;

public record CollectedCardPost(int collectionId, string cardId, string condition, string aqcuired);
