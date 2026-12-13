using System;

namespace ind_api_mvc.Dtos;

public record CollectedCardPost(string UserName, string Acquired, string Condition, string CardId);
