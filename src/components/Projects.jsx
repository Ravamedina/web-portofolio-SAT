import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import project3 from "../assets/project3.png";

function Projects() {
  const projects = [
    {
      title: "Web school",
      description: "Search movies using API and view movie details.",
      tech: "React, TMDB API, Tailwind CSS",
      demo: "#",
      github: "#",
      image: project1
    },
    {
      title: "Web lailys bakery",
      description: "Get real-time weather info for any city.",
      tech: "React, OpenWeather API, Vite",
      demo: "#",
      github: "#",
      image: project2
    },
    {
      title: "Web smarthome",
      description: "Organize daily tasks with add, edit, and delete.",
      tech: "JavaScript, Local Storage, Tailwind CSS",
      demo: "#",
      github: "#",
      image: project3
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
              alt={project.title}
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