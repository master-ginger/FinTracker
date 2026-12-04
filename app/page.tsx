export default function Home() {
  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-7xl items-center justify-center px-4 py-10 md:px-8">
      <section className="w-full rounded-2xl border bg-white p-8 text-center shadow-sm md:p-16">
        <h1 className="text-3xl font-bold md:text-5xl">Finance Tracker</h1>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-lg">
          Track your expenses, income, and investments in one place.
        </p>
      </section>
    </div>
  );
}
