import React, { useState, useEffect } from 'react';
import { AppBar, Toolbar, Typography, Button, Container, IconButton, Drawer, List, ListItem, ListItemText, Box } from '@mui/material';
import { Menu, X, Code2, ArrowRight } from 'lucide-react';

const navLinks = [
  { name: 'Home', id: 'hero' }, // Make sure your HeroSection has id="hero"
  { name: 'About', id: 'about' },
  { name: 'Services', id: 'services' },
  { name: 'Projects', id: 'projects' },
  { name: 'Contact', id: 'contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('home');

  // 1. Handle Scroll Effects (Background blur & Active Link detection)
  useEffect(() => {
    const handleScroll = () => {
      // Toggle Navbar Background
      setIsScrolled(window.scrollY > 50);

      // Detect Active Section
      const sections = navLinks.map(link => document.getElementById(link.id));
      const scrollPosition = window.scrollY + 100; // Offset for navbar height

      for (const section of sections) {
        if (section && section.offsetTop <= scrollPosition && (section.offsetTop + section.offsetHeight) > scrollPosition) {
          setActiveLink(section.id);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 2. Smooth Scroll Function
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Height of your sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setMobileOpen(false); // Close mobile menu
      setActiveLink(id);
    }
  };

  return (
    <>
      <AppBar 
        position="fixed" 
        elevation={0}
        className={`transition-all duration-500 border-b ${
          isScrolled 
            ? 'bg-[#0f172a]/90 backdrop-blur-md border-white/10  shadow-lg' 
            : 'bg-transparent border-transparent '
        }`}
      >
        <Container maxWidth="lg">
          <Toolbar className="flex justify-between  px-0">
            
            {/* LOGO */}
            <div 
              className="cursor-pointer flex items-center gap-2 group"
              onClick={() => scrollToSection('hero')}
            >
              <div className="bg-linear-to-br from-purple-600 to-blue-600 p-2 rounded-lg group-hover:rotate-12 transition-transform duration-300">
                <Code2 size={24} className="text-white" />
              </div>
              <Typography variant="h6" className="font-bold tracking-tight text-white">
                HUSSAIN<span className="text-purple-400">.</span>
              </Typography>
            </div>

            {/* DESKTOP MENU */}
            <Box className="hidden md:flex items-center gap-1 bg-white/5 p-1.5 rounded-full border border-white/10 backdrop-blur-sm">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.id)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeLink === link.id
                      ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </Box>

            {/* CALL TO ACTION BUTTON */}
            <div className="hidden md:block">
              <Button 
                variant="outlined" 
                onClick={() => scrollToSection('contact')}
                className="rounded-full border-white/20 text-white hover:border-purple-500 hover:bg-purple-500/10 normal-case px-6 py-2"
                endIcon={<ArrowRight size={16} />}
              >
                Let's Talk
              </Button>
            </div>


            {/* MOBILE MENU TOGGLE */}
            <div className="md:hidden">
            <IconButton 
              className="md:hidden  text-white" 
              onClick={() => setMobileOpen(true)}
            >
              <Menu />
            </IconButton>
            </div>
          </Toolbar>
        </Container>
      </AppBar>

      {/* MOBILE DRAWER */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        PaperProps={{
          className: "bg-[#0f172a] w-full max-w-[300px] border-l border-white/10"
        }}
      >
        <div className="p-6 h-full flex flex-col relative overflow-hidden">
          {/* Background Glow inside Menu */}
          <div className="absolute top-0 right-0 w-50 h-50 bg-purple-600/20 blur-[80px] rounded-full pointer-events-none" />

          <div className="flex justify-between items-center mb-10 relative z-10">
             <Typography variant="h6" className="font-bold text-white">Menu</Typography>
             <IconButton onClick={() => setMobileOpen(false)} className="text-gray-400 hover:text-white">
               <X />
             </IconButton>
          </div>

          <List className="space-y-2 relative z-10">
            {navLinks.map((link) => (
              <ListItem 
                button 
                key={link.name} 
                onClick={() => scrollToSection(link.id)}
                className={`rounded-xl transition-all ${
                  activeLink === link.id 
                  ? 'bg-purple-600/20 text-purple-400 border border-purple-500/30' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <ListItemText primary={link.name} primaryTypographyProps={{ fontWeight: 'medium' }} />
              </ListItem>
            ))}
          </List>

          <div className="mt-auto relative z-10">
             <Button 
               fullWidth 
               variant="contained"
               onClick={() => scrollToSection('contact')}
               className="bg-linear-to-r from-purple-600 to-blue-600 py-3 rounded-xl font-bold"
             >
               Start a Project
             </Button>
          </div>
        </div>
      </Drawer>
    </>
  );
};

export default Navbar;