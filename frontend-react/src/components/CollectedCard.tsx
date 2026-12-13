import type { CollectedCard as CollectedCardType } from "../types";

export const CollectedCard = ({ card }: { card: CollectedCardType }) => {
  return (
    <div className="cardAndInfo">
      <div className="cardInfo">
        <h2>{card.cardName}</h2>
        <p>
          <span>Set:</span> {card.nameOfSet}
        </p>
        <p>
          <span>Condition:</span> {card.condition}
        </p>
        {card.aquired && (
          <p>
            <span>Acquired:</span> {card.aquired}
          </p>
        )}
      </div>

      <img
        className="card"
        src={`${card.imgUrl}/high.webp`}
        alt={card.cardName}
      />
    </div>
  );
};
