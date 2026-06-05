function Skills() {
  const skills = [
    { name: "HTML", label: "H" },
    { name: "CSS", label: "C" },
    { name: "JavaScript", label: "JS" },
    { name: "React JS", label: "R" },
    { name: "Tailwind CSS", label: "T" },
    { name: "Git", label: "G" },
    { name: "GitHub", label: "GH" },
    { name: "Vite", label: "V" }
  ];

  return (
    <section id="skills" className="py-24 bg-slate-900">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-10">Skills</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="bg-slate-800 p-5 rounded-xl text-center flex flex-col items-center gap-4"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-950 text-2xl font-bold text-cyan-300 shadow-xl shadow-cyan-500/10">
                {skill.label}
              </div>
              <div className="text-sm font-semibold text-slate-100">
                {skill.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;