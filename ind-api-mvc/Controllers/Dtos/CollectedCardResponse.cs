using System;
using System.Data.SqlTypes;

namespace ind_api_mvc.Controllers.Dtos;


public record CollectedCardListItemAdmin(string collectionUser, string cardName, string nameOfSet, string condition, string aquired);

public record CollectedCardListItem(string cardName, string ImgUrl, string nameOfSet, string condition, string aquired);



