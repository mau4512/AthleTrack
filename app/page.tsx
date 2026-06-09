export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 text-slate-950">
      <section className="w-full max-w-2xl">
        <p className="text-sm font-medium text-emerald-700">AthleTrack</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-normal">
          Plataforma de preparación física para clubes amateur.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
          Base técnica inicial lista para construir autenticación, dashboard y
          gestión multi-tenant con Supabase.
        </p>
      </section>
    </main>
  );
}
