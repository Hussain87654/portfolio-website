
import { Container, Typography, Button, Chip } from '@mui/material';
import { Github, ExternalLink, Folder } from 'lucide-react';

const projects = [
  {
    title: 'E-Commerce Dashboard',
    description: 'A fully responsive admin dashboard with dark mode, real-time data visualization, and order management.',
    tech: ['React', 'Tailwind', 'Recharts'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop', // Placeholder
    liveLink: '#',
    codeLink: '#'
  },
  {
    title: 'Social Media App',
    description: 'A platform to connect developers, featuring profile creation, post feeds, and comment systems.',
    tech: ['MERN Stack', 'Redux', 'JWT'],
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop', // Placeholder
    liveLink: '#',
    codeLink: '#'
  },
  {
    title: 'Portfolio V1',
    description: 'My previous portfolio site showcasing my early work and progression as a developer.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1000&auto=format&fit=crop', // Placeholder
    liveLink: '#',
    codeLink: '#'
  }
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 relative">
      <Container maxWidth="lg">
        
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-semibold">
            <Folder size={16} />
            Selected Work
          </div>
          <Typography variant="h3" className="font-bold text-white">
            Featured <span className="bg-clip-text text-transparent bg-linear-to-r from-blue-400 to-purple-500">Projects</span>
          </Typography>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group flex flex-col bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] transition-all duration-300 hover:-translate-y-2">
              
              {/* Image Area */}
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#0f172a] to-transparent opacity-60" />
              </div>

              {/* Content Area */}
              <div className="p-6 flex flex-col grow">
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-4 grow">
                  {project.description}
                </p>
                
                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span key={tech} className="text-xs bg-white/5 text-purple-300 border border-white/10 px-2 py-1 rounded-md">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 mt-auto">
                  <Button 
                    variant="contained" 
                    size="small"
                    startIcon={<ExternalLink size={16} />}
                    className="bg-purple-600 hover:bg-purple-700 text-white normal-case font-bold flex-1 rounded-lg"
                    href={project.liveLink}
                  >
                    Live Demo
                  </Button>
                  <Button 
                    variant="outlined" 
                    size="small"
                    startIcon={<Github size={16} />}
                    className="border-white/20 text-white hover:bg-white/10 hover:border-white normal-case flex-1 rounded-lg"
                    href={project.codeLink}
                  >
                    Code
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </Container>
    </section>
  );
};

export default ProjectsSection;