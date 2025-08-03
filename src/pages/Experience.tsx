export default function Experience() {
  const experiences = [
    {
      title: "Frontend Developer",
      company: "Syncreon (DP World)",
      duration: "2021 – Present",
      description: `Developing and maintaining enterprise-grade frontend applications using AngularJS. Collaborated with cross-functional teams to deliver scalable features and improve UI/UX. Took initiative to introduce more modern tech in internal tools.`,
    },
    {
      title: "Software Development Intern",
      company: "Payzone",
      duration: "2020",
      description: `Worked with the C# .NET team to build and maintain payment service software. Gained practical experience in backend logic, debugging, and deployment processes.`,
    },
    {
      title: "Full-Stack Developer (Projects)",
      company: "Personal Projects",
      duration: "Ongoing",
      description: `Built multiple full-stack applications using the MERN stack, React + TypeScript, Tailwind CSS, and REST APIs. Created a mobile app in Java that integrates with a Python-based sentiment analysis engine.`,
    },
  ];

  return (
    <section className="px-4 py-20 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-gray-900 mb-12">
          Experience
        </h2>
        <div className="space-y-10">
          {experiences.map((exp, idx) => (
            <div key={idx} className="bg-gray-50 p-6 rounded-xl shadow-md">
              <h3 className="text-2xl font-semibold text-blue-700">
                {exp.title}
              </h3>
              <p className="text-lg text-gray-800">
                {exp.company} | {exp.duration}
              </p>
              <p className="text-gray-700 mt-3">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
