import { Hero } from "@/components/Hero";
import { ProblemForm } from "@/components/ProblemForm";
import { FeatureCards } from "@/components/FeatureCards";

const Index = () => {
  const scrollToForm = () => {
    const formElement = document.getElementById("submit-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen">
      <Hero onGetStarted={scrollToForm} />
      <ProblemForm />
      <FeatureCards />
    </div>
  );
};

export default Index;
