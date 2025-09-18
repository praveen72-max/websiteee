// Import necessary modules from React and Lucide-React for icons
import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { Aperture, Code, Palette, Smartphone, Layers, CheckCircle2, ArrowRight, Github, Linkedin, X, Mail } from 'lucide-react';

// Main App component which contains all sections of the portfolio.
const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulating a loading period for the logo animation
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500); // Duration of the logo animation

    return () => clearTimeout(timer);
  }, []);

  // Conditional rendering to show the logo animation or the full website
  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans antialiased">
      {loading ? (
        <SplashScreen />
      ) : (
        <>
          <Header />
          <main>
            <HeroSection />
            <AboutSection />
            <WorksSection />
            <SkillsSection />
            <ServicesSection />
            <ContactSection />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
};

// --- Custom Components ---

// Displays the logo animation while the page is loading
const SplashScreen = () => (
  <div className="flex items-center justify-center min-h-screen bg-gray-900">
    <div className="logo-container relative w-32 h-32">
      <div className="logo-circle absolute top-0 left-0 w-full h-full rounded-full border-4 border-gray-600 animate-spin-slow"></div>
      <div className="logo-icon absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl text-blue-500 opacity-0 animate-fade-in-late">
        <Aperture size={64} />
      </div>
    </div>
  </div>
);

// Navigation bar
const Header = () => (
  <header className="sticky top-0 z-50 bg-gray-900/80 backdrop-blur-sm p-4 md:px-8 flex justify-between items-center transition-all duration-300">
    <a href="#hero" className="flex items-center space-x-2 animate-fade-in-down">
      <Aperture className="text-blue-500" />
      <span className="font-bold text-lg">My Portfolio</span>
    </a>
    <nav className="hidden md:flex space-x-6 animate-fade-in-down">
      {['About', 'Works', 'Skills', 'Services', 'Contact'].map((item) => (
        <a key={item} href={`#${item.toLowerCase()}`} className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
          {item}
        </a>
      ))}
    </nav>
  </header>
);

// Hero section with a welcoming message and a call-to-action button
const HeroSection = () => (
  <section id="hero" className="min-h-screen flex flex-col items-center justify-center text-center p-4">
    <div className="animate-fade-in-up">
      <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">Hello, I'm <span className="text-blue-500">John Doe</span></h1>
      <p className="text-lg md:text-2xl text-gray-400 mb-8 max-w-2xl">
        A passionate video editor and creative professional dedicated to crafting compelling visual stories.
      </p>
      <a href="#works" className="inline-flex items-center px-8 py-3 rounded-full bg-blue-600 text-white font-semibold shadow-lg hover:bg-blue-700 transition-transform duration-300 transform hover:scale-105">
        View My Work <ArrowRight className="ml-2" size={20} />
      </a>
    </div>
  </section>
);

// About Me section
const AboutSection = () => (
  <section id="about" className="py-20 p-4 md:p-8 bg-gray-800">
    <div className="container mx-auto max-w-6xl">
      <h2 className="text-4xl font-bold text-center mb-12 animate-fade-in">About Me</h2>
      <div className="flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/2 animate-slide-in-left">
          <div className="bg-gray-700 rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://placehold.co/800x600/2f4f4f/ffffff?text=Your+Photo" 
              alt="Profile" 
              className="w-full h-auto object-cover" 
            />
          </div>
        </div>
        <div className="w-full md:w-1/2 animate-slide-in-right">
          <p className="text-lg text-gray-300 mb-6 leading-relaxed">
            I am a highly motivated and creative video editor with over 5 years of experience in the industry. My journey began with a fascination for storytelling, and I quickly discovered that video editing was the perfect medium to bring ideas to life. I specialize in crafting engaging narratives through dynamic cuts, stunning visual effects, and seamless transitions.
          </p>
          <p className="text-lg text-gray-300 leading-relaxed">
            I've had the privilege of working with various clients, from independent filmmakers to corporate brands, helping them to achieve their creative goals. My toolkit includes industry-standard software and a keen eye for detail, ensuring every project I touch is polished to perfection.
          </p>
        </div>
      </div>
    </div>
  </section>
);

// Section to display editing works
const WorksSection = () => (
  <section id="works" className="py-20 p-4 md:p-8">
    <div className="container mx-auto max-w-6xl">
      <h2 className="text-4xl font-bold text-center mb-12 animate-fade-in">My Editing Works</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3, 4, 5, 6].map((work) => (
          <div key={work} className="group overflow-hidden rounded-2xl shadow-xl hover:shadow-blue-500/50 transition-shadow duration-300 animate-fade-in-up delay-100">
            <div className="relative">
              <img 
                src={`https://placehold.co/600x400/252f3f/ffffff?text=Project+${work}`} 
                alt={`Project ${work}`} 
                className="w-full h-auto transform group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute inset-0 bg-blue-600/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-white text-lg font-bold">View Project</span>
              </div>
            </div>
            <div className="p-4 bg-gray-800">
              <h3 className="text-xl font-semibold text-white">Project Title {work}</h3>
              <p className="text-gray-400">Brief description of the project.</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// Skills section with a grid of icons and skill names
const SkillsSection = () => (
  <section id="skills" className="py-20 p-4 md:p-8 bg-gray-800">
    <div className="container mx-auto max-w-6xl">
      <h2 className="text-4xl font-bold text-center mb-12 animate-fade-in">Skills I Know</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {[
          { name: 'Video Editing', icon: Aperture },
          { name: 'Motion Graphics', icon: Palette },
          { name: 'Color Grading', icon: Layers },
          { name: 'Sound Design', icon: Code },
          { name: 'Scripting', icon: CheckCircle2 },
          { name: 'Client Communication', icon: Smartphone },
        ].map((skill, index) => (
          <div key={index} className="flex flex-col items-center p-6 bg-gray-700 rounded-xl shadow-lg hover:bg-gray-600 transition-colors duration-300 animate-fade-in-up delay-200">
            <skill.icon size={48} className="text-blue-500 mb-4" />
            <h4 className="text-xl font-semibold">{skill.name}</h4>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// Services section
const ServicesSection = () => (
  <section id="services" className="py-20 p-4 md:p-8">
    <div className="container mx-auto max-w-6xl">
      <h2 className="text-4xl font-bold text-center mb-12 animate-fade-in">Services I Offer</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          {
            title: 'Cinematic Editing',
            description: 'Crafting stunning and emotional cinematic narratives for films and documentaries.'
          },
          {
            title: 'Social Media Content',
            description: 'Creating short, engaging, and highly shareable videos for platforms like Instagram, TikTok, and YouTube.'
          },
          {
            title: 'Corporate Videos',
            description: 'Producing professional and impactful videos for businesses, including testimonials, promotional content, and training materials.'
          },
        ].map((service, index) => (
          <div key={index} className="p-8 bg-gray-800 rounded-2xl shadow-xl hover:bg-gray-700 transition-colors duration-300 animate-fade-in-up delay-300">
            <div className="flex items-center space-x-4 mb-4">
              <CheckCircle2 size={32} className="text-blue-500" />
              <h3 className="text-2xl font-bold">{service.title}</h3>
            </div>
            <p className="text-gray-400">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// Contact section
const ContactSection = () => (
  <section id="contact" className="py-20 p-4 md:p-8 bg-gray-800">
    <div className="container mx-auto max-w-2xl text-center animate-fade-in">
      <h2 className="text-4xl font-bold mb-4">Get in Touch</h2>
      <p className="text-lg text-gray-400 mb-8">
        I'm always open to new projects and collaborations. Feel free to reach out!
      </p>
      <a href="mailto:your.email@example.com" className="inline-flex items-center px-8 py-3 rounded-full bg-blue-600 text-white font-semibold shadow-lg hover:bg-blue-700 transition-transform duration-300 transform hover:scale-105">
        Send Me an Email <Mail className="ml-2" size={20} />
      </a>
    </div>
  </section>
);

// Footer with social media links
const Footer = () => (
  <footer className="bg-gray-900 border-t border-gray-700 p-8 text-center text-gray-400">
    <div className="flex justify-center space-x-6 mb-4 animate-fade-in-up">
      <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-200">
        <Github size={24} />
      </a>
      <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-200">
        <Linkedin size={24} />
      </a>
      <a href="https://x.com/yourusername" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-200">
        <X size={24} />
      </a>
    </div>
    <p>&copy; {new Date().getFullYear()} John Doe. All rights reserved.</p>
  </footer>
);

// Render the App component into the root element
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
