import Image from 'next/image';

export default function Home() {
  const skills = [
    'Frontend Development',
    'React & Next.js',
    'UI/UX Design',
    'Tailwind CSS',
    'JavaScript/TypeScript',
    'Node.js'
  ];

  return (
    <div className="min-h-screen pt-16 flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
                Faliq
              </h1>
              <div className="space-y-3">
                {skills.map((skill, index) => (
                  <div
                    key={index}
                    className="text-gray-300 text-lg md:text-xl opacity-0 animate-pulse"
                    style={{
                      animation: `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`
                    }}
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Content - Profile Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-80 h-80 md:w-96 md:h-96 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                <div className="w-72 h-72 md:w-88 md:h-88 bg-gray-800 rounded-full flex items-center justify-center text-6xl font-bold text-gray-400">
                  F
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-blue-400 rounded-full animate-ping"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-purple-400 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}