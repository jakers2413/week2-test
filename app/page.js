import CardGrid from "../components/CardGrid";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="mb-10 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-700">
          Menu
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
          Discover tasty plates from our data.
        </h1>
       
      </section>
      <CardGrid />
    </main>
  );
}