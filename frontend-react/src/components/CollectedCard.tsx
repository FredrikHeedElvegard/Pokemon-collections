import type { CollectedCard as CollectedCardType } from "../types";

export const CollectedCard = ({ card }: { card: CollectedCardType }) => {
  return (
    <article className="rounded-xl bg-white p-3 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      {card.imgUrl ? (
        <img
          className="aspect-[63/88] w-full rounded-lg object-contain"
          src={`${card.imgUrl}/high.webp`}
          alt={card.cardName}
          loading="lazy"
        />
      ) : (
        <div className="flex aspect-[63/88] w-full items-center justify-center rounded-lg bg-slate-100 text-sm text-muted">
          No image
        </div>
      )}

      <h2 className="mt-3 text-lg leading-tight">{card.cardName}</h2>
      <p className="text-sm text-muted">{card.nameOfSet}</p>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="rounded-full bg-ink px-3 py-1 font-semibold text-white">
          {card.condition}
        </span>
        {card.aquired && (
          <span className="text-muted">
            {new Date(card.aquired).toLocaleDateString("sv-SE")}
          </span>
        )}
      </div>
    </article>
  );
};
