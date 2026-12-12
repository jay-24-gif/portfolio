const Projects = () => {
  const projects = [
    {
      title: "Customer Support",
      desc: "Assisted customers with inquiries, resolved issues, and ensured a smooth and satisfying support experience across multiple channels.",
      tech: "Customer Service"
    },
    {
      title: "Technical Support",
      desc: "Diagnosed and resolved technical issues, guided users through troubleshooting steps, and provided clear solutions for hardware and software concerns.",
      tech: "IT Helpdesk"
    },
    {
      title: "Customer Support (Airlines Account)",
      desc: "Handled airline booking changes, flight inquiries, and travel-related concerns, delivering timely and accurate support to passengers.",
      tech: "Airline Support"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Projects</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow hover:shadow-xl transition">
              <div className="h-52 bg-gray-200 rounded-2xl mb-6"></div>
              <h3 className="text-2xl font-semibold mb-2">{p.title}</h3>
              <p className="text-gray-600 mb-4">{p.desc}</p>
              <p className="text-sm text-indigo-600">{p.tech}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;