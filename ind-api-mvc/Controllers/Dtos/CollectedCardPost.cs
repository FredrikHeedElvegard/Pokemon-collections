using System;

namespace ind_api_mvc.Controllers.Dtos;

public record CollectedCardPost(string userName, string Acquired, string Condition, string CardId);
