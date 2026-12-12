const Skills = () => {
  const skills = [
    "Python", "Tailwind CSS", "JavaScript", "React.js", "HTML/CSS", 
    "Node.js", "Git & GitHub"
  ];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill, i) => (
            <div key={i} className="bg-gray-50 p-8 rounded-3xl text-center font-medium text-lg hover:bg-indigo-50 transition">
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;