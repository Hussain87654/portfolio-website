
import { Container, Typography, Button } from '@mui/material';
import { Mail, MessageCircle, Github, ArrowUpRight } from 'lucide-react';

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

      <Container maxWidth="md" className="relative z-10 text-center">
        
        <div className="inline-block p-3 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-md">
           <MessageCircle className="text-purple-400" />
        </div>

        <Typography variant="h3" className="font-bold text-white mb-6">
          Let’s work together or <br /> just say hi!
        </Typography>

        <p className="text-gray-400 text-lg mb-12">
          I'm always open to discussing product design work or partnership opportunities.
        </p>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Email Card */}
          <a 
            href="mailto:0hussiannaeem786@gmail.com" 
            className="group bg-white/5 hover:bg-white/10 border border-white/10 p-6 rounded-2xl transition-all hover:-translate-y-1 flex flex-col items-center gap-4"
          >
            <div className="p-3 bg-blue-500/20 rounded-full text-blue-400">
              <Mail size={24} />
            </div>
            <div>
              <h4 className="text-white font-semibold">Email Me</h4>
              <p className="text-gray-400 text-sm">0hussiannaeem786...</p>
            </div>
          </a>

          {/* WhatsApp Card */}
          <a 
            href="https://wa.me/923202013362" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group bg-white/5 hover:bg-white/10 border border-white/10 p-6 rounded-2xl transition-all hover:-translate-y-1 flex flex-col items-center gap-4"
          >
            <div className="p-3 bg-green-500/20 rounded-full text-green-400">
              <MessageCircle size={24} />
            </div>
            <div>
              <h4 className="text-white font-semibold">WhatsApp</h4>
              <p className="text-gray-400 text-sm">+92 320 2013362</p>
            </div>
          </a>

          {/* GitHub Card */}
          <a 
            href="https://github.com/hussain87654" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group bg-white/5 hover:bg-white/10 border border-white/10 p-6 rounded-2xl transition-all hover:-translate-y-1 flex flex-col items-center gap-4"
          >
            <div className="p-3 bg-purple-500/20 rounded-full text-purple-400">
              <Github size={24} />
            </div>
            <div>
              <h4 className="text-white font-semibold">GitHub</h4>
              <p className="text-gray-400 text-sm">hussain87654</p>
            </div>
          </a>
        </div>
      </Container>
      
      {/* Footer Copyright */}
      <div className="text-center mt-20 border-t border-white/10 pt-8 text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} Hussain Naeem. All rights reserved.</p>
      </div>
    </section>
  );
};

export default ContactSection;