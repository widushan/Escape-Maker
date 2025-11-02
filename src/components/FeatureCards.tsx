import { MessageCircle, Lightbulb, CheckCircle } from "lucide-react";

const features = [
  {
    icon: MessageCircle,
    title: "SHARE YOUR STORY",
    description: "Tell us what's going on in your own words. We're here to listen without judgment."
  },
  {
    icon: Lightbulb,
    title: "GET SOLUTIONS",
    description: "Receive personalized advice and actionable steps to overcome your challenge."
  },
  {
    icon: CheckCircle,
    title: "MOVE FORWARD",
    description: "Take control and make progress with clear guidance and support every step of the way."
  }
];

export const FeatureCards = () => {
  return (
    <section className="py-20 bg-[image:var(--gradient-hero)]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            HOW IT WORKS
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Three simple steps to getting the help you need
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 text-center shadow-[var(--shadow-large)] hover:shadow-[var(--shadow-large)] hover:scale-105 transition-[var(--transition-smooth)] group"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6 group-hover:bg-primary/20 transition-[var(--transition-smooth)]">
                <feature.icon className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
