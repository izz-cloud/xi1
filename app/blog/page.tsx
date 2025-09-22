export default function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: 'Getting Started with Next.js 14',
      date: 'December 15, 2024',
      summary: 'A comprehensive guide to building modern web applications with Next.js 14 and its latest features.'
    },
    {
      id: 2,
      title: 'Mastering Tailwind CSS',
      date: 'December 10, 2024',
      summary: 'Tips and tricks for creating beautiful designs with Tailwind CSS utility classes.'
    },
    {
      id: 3,
      title: 'React Hooks Best Practices',
      date: 'December 5, 2024',
      summary: 'Learn the best practices for using React hooks in your applications effectively.'
    },
    {
      id: 4,
      title: 'TypeScript for Beginners',
      date: 'November 28, 2024',
      summary: 'An introduction to TypeScript and how it can improve your JavaScript development experience.'
    },
    {
      id: 5,
      title: 'Building Responsive Layouts',
      date: 'November 20, 2024',
      summary: 'Techniques for creating responsive and mobile-first web layouts that work on all devices.'
    },
    {
      id: 6,
      title: 'Modern CSS Techniques',
      date: 'November 15, 2024',
      summary: 'Exploring modern CSS features like Grid, Flexbox, and custom properties for better styling.'
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Blog <span className="text-blue-400">Posts</span>
          </h1>
          <p className="text-gray-300 text-lg">
            Thoughts, tutorials, and insights about web development
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-white hover:text-blue-400 transition-colors cursor-pointer">
                  {post.title}
                </h2>
                
                <p className="text-sm text-blue-400 font-medium">
                  {post.date}
                </p>
                
                <p className="text-gray-300 leading-relaxed">
                  {post.summary}
                </p>
                
                <div className="pt-4">
                  <button className="text-blue-400 hover:text-blue-300 font-medium text-sm transition-colors">
                    Read More →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}