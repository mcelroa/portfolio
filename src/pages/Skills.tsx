export default function Skills() {
  const skillCategories = {
    Frontend: [
      "React",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "AngularJS",
    ],
    Backend: ["Node.js", "Express", "C# .NET", "Java", "Python", "Flask"],
    Databases: ["SQL Server", "PostgreSQL", "MongoDB", "MySQL"],
    Tools: ["Git", "GitHub", "VS Code", "Postman"],
  };

  return (
    <section className="px-4 py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-gray-900 mb-12">
          Skills
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(skillCategories).map(([category, skills], idx) => (
            <div key={idx} className="bg-white shadow-md rounded-xl p-6">
              <h3 className="text-xl font-semibold text-blue-600 mb-4">
                {category}
              </h3>
              <ul className="space-y-2 text-gray-700">
                {skills.map((skill, i) => (
                  <li key={i} className="pl-2 border-l-4 border-blue-200">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
