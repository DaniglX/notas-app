export default function Home() {
  return (
    <main className="p-4 md:p-8">
      <h1 className="text-3xl font-bold">Mis notas</h1>
      <h1 className="text-3xl font-bold">Mis notas</h1>
      <Link
        href="/notas/nueva"
        className="mt-4 inline-block rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        Nueva nota
      </Link>
      <Suspense fallback={<p className="mt-4">Cargando notas...</p>}></Suspense>
      <p className="mt-2">Página principal</p>
    </main>
  );
}
