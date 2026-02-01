
import { Container, Typography } from '@mui/material';
import { MonitorSmartphone, Code, Palette, Zap } from 'lucide-react';

const services = [
  {
    title: 'Responsive Web Design',
    desc: 'Mobile-friendly and pixel-perfect layouts that work on any device.',
    icon: <MonitorSmartphone size={32} />,
    color: 'from-blue-400 to-cyan-300'
  },
  {
    title: 'Frontend Development',
    desc: 'Clean, scalable, and maintainable code using modern frameworks.',
    icon: <Code size={32} />,
    color: 'from-purple-400 to-pink-300'
  },
  {
    title: 'UI/UX Improvements',
    desc: 'Enhancing user experience through thoughtful and intuitive design.',
    icon: <Palette size={32} />,
    color: 'from-orange-400 to-red-300'
  },
  {
    title: 'Website Optimization',
    desc: 'Improving speed, performance, and SEO-readiness for better ranking.',
    icon: <Zap size={32} />,
    color: 'from-green-400 to-emerald-300'
  }
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 relative z-10">
      <Container maxWidth="lg">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <Typography variant="h3" className="font-bold text-white">
            My <span className="bg-clip-text text-transparent bg-linear-to-r from-purple-400 to-blue-500">Services</span>
          </Typography>
          <p className="text-gray-400 max-w-2xl mx-auto">
            I help brings ideas to life with a focus on performance and user experience.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <div key={index} className="group relative p-1 rounded-2xl bg-linear-to-br from-white/10 to-transparent hover:from-purple-500/50 hover:to-blue-500/50 transition-all duration-500">
              {/* Glass Card Content */}
              <div className="bg-[#0f172a] h-full p-8 rounded-xl relative z-10 flex flex-col gap-4 border border-white/5 group-hover:border-transparent transition-all">
                
                {/* Icon Circle */}
                <div className={`w-14 h-14 rounded-full flex items-center justify-center bg-linear-to-br ${service.color} bg-opacity-10 text-white shadow-[0_0_20px_rgba(0,0,0,0.3)]`}>
                  {service.icon}
                </div>

                <div>
                  <Typography variant="h5" className="font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                    {service.title}
                  </Typography>
                  <Typography className="text-gray-400 text-sm leading-relaxed">
                    {service.desc}
                  </Typography>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default ServicesSection;
