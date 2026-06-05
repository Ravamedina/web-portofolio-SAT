import profileImage from "../assets/jktrapa.jpeg";

function About() {
  return (
    <section id="about" className="py-24 max-w-5xl mx-auto px-6">
      <h2 className="text-4xl font-bold mb-8">
        About Me
      </h2>

      <div className="grid gap-8 items-center lg:grid-cols-[0.9fr_0.7fr]">
        <div className="space-y-6 lg:pr-10">
          <p className="text-slate-400 leading-8">
            Hi, I'm Rava Satria Medina — a 16-year-old student at Sekolah Developer Indonesia.
            I love programming and multimedia, and I am working to sharpen my skills in software development and digital creativity.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-slate-900/80 border border-white/10 p-4">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Experience</p>
              <p className="mt-2 text-white font-semibold">Belajar coding sejak muda</p>
            </div>
            <div className="rounded-3xl bg-slate-900/80 border border-white/10 p-4">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Focus</p>
              <p className="mt-2 text-white font-semibold">Front-end development & desain</p>
            </div>
          </div>
        </div>

        <div className="max-w-xs mx-auto rounded-[2rem] overflow-hidden border border-white/10 bg-slate-900 shadow-lg shadow-slate-950/30">
          <img
            src={profileImage}
            alt="Foto saya"
            className="w-full object-cover aspect-[4/5]"
          />
        </div>
      </div>
    </section>
  );
}

export default About;