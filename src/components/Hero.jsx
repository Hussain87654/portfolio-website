
import { Button, Container, Typography, Box, IconButton } from '@mui/material';
import { Github, Linkedin, Mail, ArrowRight, MousePointer2 } from 'lucide-react';
import Profile from '../assets/profile.png'

const HeroSection = () => {
  return (
    <section id='hero' className="relative min-h-[90vh] pt-32 flex items-center overflow-hidden bg-[#0f172a]">
      
      {/* --- linearY BACKGROUND EFFECTS --- */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-150 h-150 bg-purple-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] left-[-5%] w-125 h-125 bg-blue-600/10 rounded-full blur-[120px]" />
      </div>

      <Container maxWidth="lg" className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* LEFT CONTENT: TEXT */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-purple-400 text-sm font-medium backdrop-blur-md">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-purple-500"></span>
              </span>
              Available for Freelance
            </div>

            <div className="space-y-4">
              <Typography variant="h4" className="text-gray-400 font-light tracking-wide">
                Hi, I'm <span className="text-white font-semibold">Hussain</span>
              </Typography>
              
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
                <span className="bg-clip-text text-transparent bg-linear-to-r from-blue-400 via-purple-500 to-pink-500">
                  Frontend Web <br /> Developer.
                </span>
              </h1>
            </div>

            <Typography className="max-w-xl text-lg text-gray-400 leading-relaxed mx-auto lg:mx-0">
              I craft clean, responsive, and user-friendly websites using 
              <span className="text-white font-medium"> HTML, CSS, JavaScript</span>, and modern 
              frontend frameworks. Let’s build something great together!
            </Typography>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <Button 
                variant="contained" 
                size="large"
                className="bg-linear-to-r from-purple-600 to-blue-600 hover:shadow-[0_0_20px_rgba(147,51,234,0.3)] transition-all px-8 py-3 rounded-xl normal-case text-lg font-bold"
                endIcon={<ArrowRight size={20} />}
              >
                Hire Me
              </Button>
              
              <div className="flex items-center gap-2">
                <IconButton className="text-gray-400 hover:text-white hover:bg-white/5 border border-white/10 transition-colors">
                  <Github size={24} />
                </IconButton>
                <IconButton className="text-gray-400 hover:text-white hover:bg-white/5 border border-white/10 transition-colors">
                  <Linkedin size={24} />
                </IconButton>
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT: PICTURE */}
          <div className="relative flex justify-center items-center">
            {/* Decorative Background for Image */}
            <div className="absolute inset-0 bg-linear-to-r from-purple-500/20 to-blue-500/20 blur-[80px] rounded-full scale-75 animate-pulse" />
            
            {/* The Image Frame */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-linear-to-r from-purple-600 to-blue-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              
              <div className="relative w-72 h-96 md:w-80 md:h-112.5 overflow-hidden rounded-3xl border border-white/10 bg-[#1e293b] backdrop-blur-2xl">
                <img 
                  src={Profile} // REPLACE THIS WITH YOUR PICTURE
                  alt="Hussain Naeem" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Float Card Icon (Visual Detail) */}
                <div className="absolute bottom-6 left-8 bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-2xl shadow-2xl hidden md:block">
                    <MousePointer2 className="text-purple-400 mb-1" size={20} />
                    <div className="text-[10px] text-gray-300 uppercase tracking-widest font-bold">Interactive UI</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
};

export default HeroSection;