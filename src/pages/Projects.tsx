const projects = [
  {
    title: "Dreamscape",
    description:
      "A web app that acts as a dream journal for users and then allows them to generate AI interpretations and images of their dreams",
    tech: ["React", "TypeScript", ".NET Core", "SQL Server"],
    github: "https://github.com/mcelroa/DreamscapeAPI",
  },
  {
    title: "Rent Review",
    description:
      "A web app that allows users to review long term rental properties to avoid bad living situations",
    tech: ["React", "TailwindCSS", "MongoDB", "Express", "Node"],
    github: "https://github.com/mcelroa/rent-review-backend",
  },
  {
    title: "Vicinity",
    description:
      "An Android App that allows users to select their interests and get daily recommendations of amenities in their area that might interest them",
    tech: ["Java", "Android Studio", "Firebase"],
  },
];

export default function Projects() {
  return (
    <section className="px-4 py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-gray-900 mb-12">
          Projects
        </h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <div key={idx} className="bg-white shadow rounded-xl p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {project.title}
              </h3>
              <p className="text-gray-600 mb-3">{project.description}</p>
              <div className="flex flex-wrap gap-2 text-sm text-gray-500 mb-4">
                {project.tech.map((tech, i) => (
                  <span key={i} className="bg-gray-200 rounded-full px-3 py-1">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline">
                    GitHub
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
