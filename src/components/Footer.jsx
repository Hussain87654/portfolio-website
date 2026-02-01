
import { Container, IconButton, Typography } from '@mui/material';
import { Github, Linkedin, Twitter, Code2 } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#020617] border-t border-white/10 pt-16 pb-8 relative z-10">
      <Container maxWidth="lg">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
          
          {/* Logo & Tagline */}
          <div className="text-center md:text-left">
            <Typography variant="h6" className="font-bold tracking-tighter flex items-center justify-center md:justify-start gap-2 mb-2 text-white">
               <Code2 className="text-purple-500" /> HUSSAIN.
            </Typography>
            <p className="text-gray-400 text-sm">
              Building digital experiences that matter.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-4">
            <IconButton 
                href="https://github.com/hussain87654" 
                target="_blank"
                className="text-gray-400 hover:text-white hover:bg-white/10 transition-all"
            >
              <Github size={20} />
            </IconButton>
            <IconButton 
                href="#" // Add your LinkedIn Link
                className="text-gray-400 hover:text-blue-400 hover:bg-blue-400/10 transition-all"
            >
              <Linkedin size={20} />
            </IconButton>
            <IconButton 
                href="#" // Add your Twitter/X Link
                className="text-gray-400 hover:text-sky-400 hover:bg-sky-400/10 transition-all"
            >
              <Twitter size={20} />
            </IconButton>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="border-t border-white/5 pt-8 text-center md:flex md:justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Hussain Naeem. All rights reserved.</p>
          <div className="flex gap-6 justify-center mt-4 md:mt-0">
            <a href="#" className="hover:text-purple-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-purple-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;