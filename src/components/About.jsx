
import { Container, Typography, Box, Grid } from '@mui/material';
import { User, Code, Layout, Sparkles } from 'lucide-react';

const AboutSection = () => {
  return (
    <section id="about" className="relative py-24 overflow-hidden">
      <Container maxWidth="lg">
        <Grid container spacing={8} alignItems="center">
          
          {/* Left Side: Visual Element */}
          <Grid item xs={12} md={5} className="relative">
            <div className="relative z-10 w-full aspect-square rounded-3xl bg-linear-to-br from-white/10 to-white/5 border border-white/20 backdrop-blur-xl flex items-center justify-center group overflow-hidden">
              {/* Animated Background Glow for the Card */}
              <div className="absolute inset-0 bg-linear-to-tr from-purple-500/20 via-transparent to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Icon Stack */}
              <div className="relative text-center w-fit p-3.5">
                <div className="p-6 bg-purple-500/20 rounded-2xl mb-4 inline-block">
                  <User size={64} className="text-purple-400" />
                </div>
                <Typography variant="h5" className="font-bold text-white">
                  Hussain Naeem
                </Typography>
                <Typography className="text-purple-300/80 text-sm">
                  Frontend Developer
                </Typography>
              </div>
            </div>
            
            {/* Background Decorative Circles (lineary vibe) */}
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-blue-500/30 blur-3xl rounded-full" />
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-purple-500/30 blur-3xl rounded-full" />
          </Grid>

          {/* Right Side: Content */}
          <Grid item xs={12} md={7}>
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-semibold">
                <Sparkles size={16} />
                About Me
              </div>
              
              <Typography variant="h3" className="font-bold text-white tracking-tight">
                Crafting <span className="bg-clip-text text-transparent bg-linear-to-r from-blue-400 to-purple-500">Digital Experiences</span>
              </Typography>

              <Typography className="text-gray-400 text-lg leading-relaxed">
                I'm <span className="text-white font-medium">Hussain Naeem</span>, a passionate Frontend Web Developer with a knack for creating visually stunning and user-friendly websites. 
              </Typography>

              <Typography className="text-gray-400 text-lg leading-relaxed">
                With a strong foundation in <span className="text-white">HTML, CSS, and JavaScript</span>, I bring designs to life and ensure seamless user experiences. My goal is to craft responsive and engaging web applications that leave a lasting impression.
              </Typography>

              {/* Quick Info Grid */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="flex items-start gap-3">
                  <div className="mt-1 p-2 bg-white/5 rounded-lg border border-white/10 text-blue-400">
                    <Code size={20} />
                  </div>
                  <div>
                    <Typography className="text-white font-medium">Clean Code</Typography>
                    <Typography variant="body2" className="text-gray-500">Maintainable & Scalable</Typography>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 p-2 bg-white/5 rounded-lg border border-white/10 text-purple-400">
                    <Layout size={20} />
                  </div>
                  <div>
                    <Typography className="text-white font-medium">Responsive</Typography>
                    <Typography variant="body2" className="text-gray-500">Desktop to Mobile</Typography>
                  </div>
                </div>
              </div>
            </div>
          </Grid>
        </Grid>
      </Container>
    </section>
  );
};

export default AboutSection;