import Image from "next/image";

export default function Card({ plate }) {
  const formattedPrice =
    typeof plate.price === "number"
      ? plate.price.toFixed(2)
      : plate.price;

  return (
    <article className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-950">
      <div className="relative h-48 w-full bg-zinc-100 dark:bg-zinc-900">
        <Image
          src={plate.image}
          alt={plate.name}
          fill
          className="object-cover transition duration-300 hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
      </div>
      <div className="p-5">
        <div className="mb-3 flex items-center justify-between text-xs uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400">
          <span>{plate.category}</span>
          <span className="font-semibold text-amber-600">${formattedPrice}</span>
        </div>
        <h3 className="text-lg font-semibold text-zinc-950 dark:text-zinc-50">
          {plate.name}
        </h3>
      </div>
    </article>
  );
}