function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-3xl">
        <h2 className="text-cyan-400 text-lg mb-3">
          Hello, I'm
        </h2>

        <h1 className="text-6xl font-bold mb-4">
          Rava Satria Medina
        </h1>

        <p className="text-slate-400 text-lg">
          Front-End Developer specializing in
          React JS and modern web interfaces.
        </p>

        <div className="mt-8 flex gap-4 justify-center">
          <a
            href="#projects"
            className="bg-cyan-500 px-6 py-3 rounded-lg"
          >
            View Projects
          </a>
        </div>
      </div>
    </section>

  );
}

export default Hero;