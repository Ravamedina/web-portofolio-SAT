import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import project3 from "../assets/project3.png";

function Projects() {
  const projects = [
    {
      title: "Web school",
      description: "Website sekolah online dengan halaman kursus, detail materi, dan navigasi belajar yang responsif.",
      tech: "React, TMDB API, Tailwind CSS",
      demo: "#",
      github: "#",
      image: project1,
      imageAlt: "Screenshot of Web school project showing a movie search interface"
    },
    {
      title: "Web lailys bakery",
      description: "Website toko roti Laily's Bakery dengan galeri produk, menu kue, dan tampilan visual yang menarik.",
      tech: "React, OpenWeather API, Vite",
      demo: "#",
      github: "#",
      image: project2,
      imageAlt: "Screenshot of Web lailys bakery project showing bakery website design"
    },
    {
      title: "Web smarthome",
      description: "Aplikasi smart home untuk mengelola tugas harian, menambahkan catatan, dan melacak aktivitas rumah.",
      tech: "JavaScript, Local Storage, Tailwind CSS",
      demo: "#",
      github: "#",
      image: project3,
      imageAlt: "Screenshot of Web smarthome project showing smart home task manager"
    }
  ];

  return (
    <section id="projects" className="py-24 max-w-6xl mx-auto px-6">
      <h2 className="text-4xl font-bold mb-10">Projects</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-slate-900 rounded-xl overflow-hidden border border-white/10 shadow-xl shadow-slate-950/20"
          >
            <img
              src={project.image}
              alt={project.imageAlt}
              className="h-48 w-full object-cover"
            />

            <div className="p-5">
              <h3 className="text-xl font-bold text-white">{project.title}</h3>
              <p className="text-slate-400 mt-3">{project.description}</p>
              <p className="text-sm text-slate-500 mt-4">{project.tech}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={project.github}
                  className="rounded-full border border-cyan-500 px-4 py-2 text-sm text-cyan-300 hover:bg-cyan-500/10"
                >
                  GitHub
                </a>
                <a
                  href={project.demo}
                  className="rounded-full border border-slate-700 bg-slate-950 px-4 py-2 text-sm text-white hover:bg-slate-800"
                >
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;