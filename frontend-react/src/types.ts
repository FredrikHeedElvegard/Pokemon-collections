export type CardBrief = {
  id: string;
  localID: string;
  name: string;
};

export type Card = {
  id: string;
  name: string;
  illustrator: string;
  image: string;
  pricing: {
    cardmarket: {
      avg: number;
    };
  };
  set: {
    name: string;
  };
  variants: {
    firstEdition: boolean;
  };
};

export type CollectedCard = {
  cardName: string;
  nameOfSet: string;
  condition: string;
  aquired: string;
  imgUrl: string;
};
