function Navbar() {
  return (
    <nav className="fixed top-0 w-full backdrop-blur-md bg-slate-950/70 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-5">
        <h1 className="font-bold text-xl text-cyan-400">
          Rava
        </h1>

        <ul className="hidden md:flex gap-8 text-white">
          <li>
            <a href="#about" className="transition hover:text-cyan-300">
              About
            </a>
          </li>
          <li>
            <a href="#skills" className="transition hover:text-cyan-300">
              Skills
            </a>
          </li>
          <li>
            <a href="#projects" className="transition hover:text-cyan-300">
              Projects
            </a>
          </li>
          <li>
            <a href="#contact" className="transition hover:text-cyan-300">
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;