import Card from "./Card";
import plates from "../data/plates.json";

export default function CardGrid() {
  return (
    <section>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {plates.map((plate) => (
          <Card key={plate.id} plate={plate} />
        ))}
      </div>
    </section>
  );
}