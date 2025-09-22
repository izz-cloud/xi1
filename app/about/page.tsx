import { Instagram, Github, Linkedin, Download } from 'lucide-react';

export default function About() {
  const skills = [
    'Frontend Development',
    'React & Next.js',
    'UI/UX Design',
    '3D Modeling',
    'Tailwind CSS',
    'JavaScript/TypeScript',
    'Node.js'
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Main Skills</h2>
              <div className="grid grid-cols-2 gap-4">
                {skills.map((skill, index) => (
                  <div key={index} className="text-gray-300">
                    {skill}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-gray-300 leading-relaxed mb-8">
                I'm a passionate web developer with expertise in modern frontend technologies. 
                I enjoy creating beautiful, functional, and user-friendly websites and applications. 
                My goal is to deliver high-quality solutions that exceed expectations.
              </p>

              <button className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                <Download size={20} />
                <span>Download Resume</span>
              </button>
            </div>
          </div>

          {/* Right Content - Profile Card */}
          <div className="flex justify-center lg:justify-end">
            <div className="bg-gray-800 rounded-xl p-8 border border-gray-700 text-center max-w-sm w-full">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                <div className="w-28 h-28 bg-gray-700 rounded-full flex items-center justify-center text-2xl font-bold text-gray-300">
                  F
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-6">Faliq</h3>

              {/* Social Media Icons in Card */}
              <div className="flex justify-center space-x-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-pink-400 rounded-full transition-all duration-300"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white rounded-full transition-all duration-300"
                >
                  <Github size={20} />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-blue-400 rounded-full transition-all duration-300"
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Education Section */}
        <div className="border-t border-gray-800 pt-12">
          <h2 className="text-3xl font-bold text-white mb-8">Education</h2>
          <div className="bg-gray-800 rounded-xl p-8 border border-gray-700">
            <h3 className="text-xl font-semibold text-white mb-2">Web Development</h3>
            <p className="text-blue-400 font-medium mb-2">SMKs Antartika 2 Sidoarjo</p>
            <p className="text-gray-400">2024 – Recent</p>
          </div>
        </div>
      </div>
    </div>
  );
}