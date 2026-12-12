import profilePic from '../assets/profile.jpg'
const Hero = () => {
  return (
    <section id="about" className="min-h-screen bg-gradient-to-br from-indigo-50 to-white flex items-center py-20">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="text-6xl md:text-7xl font-bold text-gray-900">
            Hi, I'm <span className="text-indigo-600">John Carlo Habitan</span>
          </h1>
          <p className="text-xl text-gray-600">
            Customer Support Representative | Student at Cavite State University
          </p>
          <p className="text-lg text-gray-500">
            Passionate about building clean, responsive, and modern web applications using React and Tailwind CSS.
          </p>
          <div className="flex gap-4">
            <a href="#projects" className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-indigo-700">
              View My Projects
            </a>
          </div>
        </div>
        <div className="flex justify-center">
          <img 
            src={profilePic} 
            alt="Profile" 
            className="rounded-3xl shadow-2xl w-full max-w-md"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;