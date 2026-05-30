function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-black text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.18),transparent_20%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.1),transparent_16%)]" />
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <p className="mb-6 text-sm uppercase tracking-[0.4em] text-cyan-400">
          Backend · AI · Cloud · Databases
        </p>
        <h1 className="text-6xl font-bold leading-tight sm:text-7xl">
          Andrés Bohórquez
        </h1>
        <p className="mt-6 max-w-3xl text-lg text-gray-400 leading-8">
          Me especializo en construir APIs escalables, soluciones en la nube y
          modelos inteligentes que impulsan experiencias reales y productos
          robustos.
        </p>
      </div>
    </section>
  )
}

export default Hero