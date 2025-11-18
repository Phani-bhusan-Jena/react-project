import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Leaf, ArrowRight } from 'lucide-react';
import heroBackground from '@/assets/hero-background.jpg';

const Landing = () => {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative flex min-h-screen items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${heroBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container relative z-10 text-center px-4">
          <div className="flex justify-center mb-6 animate-bounce">
            <Leaf className="h-16 w-16 text-primary" />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
            Paradise Nursery
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-4 max-w-2xl mx-auto drop-shadow-md">
            Welcome to Paradise Nursery, where green dreams come true!
          </p>
          
          <div className="max-w-3xl mx-auto mb-8 p-6 bg-white/10 backdrop-blur-md rounded-lg border border-white/20">
            <p className="text-white text-lg leading-relaxed">
              At Paradise Nursery, we are passionate about bringing nature closer to you. 
              Founded in 2024, we specialize in providing a wide variety of high-quality plants 
              that will transform your living spaces into green havens. Whether you're a seasoned 
              gardener or just starting your green journey, we have the perfect plants for you.
            </p>
          </div>

          <Link to="/products">
            <Button size="lg" className="text-lg px-8 py-6 shadow-soft">
              Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Landing;
