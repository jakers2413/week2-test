export default function Header() {
  return (
    <header className="border-b border-zinc-200 bg-white/90 px-6 py-4 shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <div>
          <p className="text-lg font-semibold text-zinc-950 dark:text-zinc-50">
            Laurus Food App
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800">
            Login
          </button>
          <button className="rounded-full bg-amber-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-amber-700">
            Register
          </button>
        </div>
      </div>
    </header>
  );
}