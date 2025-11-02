import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-image.jpg";

export const Hero = ({ onGetStarted }: { onGetStarted: () => void }) => {
  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[image:var(--gradient-hero)]" />
      
      {/* Background image with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          GET ME OUTTA THIS
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-4 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
          Stuck in a situation? We're here to help you find a way out.
        </p>
        <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
          Share your problem and get actionable solutions tailored to your needs.
        </p>
        <Button 
          variant="hero" 
          size="lg"
          onClick={onGetStarted}
          className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300 text-lg px-10 py-6 h-auto"
        >
          SUBMIT YOUR PROBLEM
        </Button>
      </div>
    </section>
  );
};
