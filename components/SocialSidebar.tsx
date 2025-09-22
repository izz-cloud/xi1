"use client";
import { usePathname } from 'next/navigation';
import { Instagram, Github, Linkedin } from 'lucide-react';

export default function SocialSidebar() {
  const pathname = usePathname();
  
  // Don't show sidebar on About and Contact pages
  if (pathname === '/about' || pathname === '/contact') {
    return null;
  }

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col space-y-4">
      <a
        href="https://instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        className="p-3 bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-pink-400 rounded-full transition-all duration-300 hover:scale-110"
      >
        <Instagram size={20} />
      </a>
      <a
        href="https://github.com"
        target="_blank"
        rel="noopener noreferrer"
        className="p-3 bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white rounded-full transition-all duration-300 hover:scale-110"
      >
        <Github size={20} />
      </a>
      <a
        href="https://linkedin.com"
        target="_blank"
        rel="noopener noreferrer"
        className="p-3 bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-blue-400 rounded-full transition-all duration-300 hover:scale-110"
      >
        <Linkedin size={20} />
      </a>
    </div>
  );
}