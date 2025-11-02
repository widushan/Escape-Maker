import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export const ProblemForm = () => {
  const [problem, setProblem] = useState("");
  const [category, setCategory] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [excuse, setExcuse] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!problem.trim()) {
      toast.error("Please describe your problem");
      return;
    }
    
    if (!category) {
      toast.error("Please select a category");
      return;
    }

    setIsSubmitting(true);
    
    try {
      const response = await fetch("http://localhost:5678/webhook-test/0e80e6c0-cde2-4314-a073-8a38a856332f", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          category,
          problem,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit problem");
      }

  const data = await response.json();

  // Prefer the webhook's `output` field. Fall back to other known keys if missing.
  // Keep the resulting value as a string for display; preserve newlines with `whitespace-pre-wrap`.
  const outputValue = data?.output ?? data?.result?.output ?? data?.response ?? data?.message ?? data?.excuse ?? data;
  const excuseText = typeof outputValue === "string" ? outputValue : JSON.stringify(outputValue);

  setExcuse(excuseText);
      toast.success("Problem submitted successfully! We'll help you get outta this.");
      setProblem("");
      setCategory("");
    } catch (error) {
      toast.error("Failed to submit problem. Please try again.");
      console.error("Submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="submit-form" className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            TELL US WHAT'S GOING ON
          </h2>
          <p className="text-lg text-muted-foreground">
            Share your problem and we'll work together to find a solution
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-8 shadow-[var(--shadow-medium)] space-y-6">
          <div className="space-y-2">
            <Label htmlFor="category" className="text-base font-semibold">
              Problem Category
            </Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger id="category" className="h-12">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="personal">Personal Issue</SelectItem>
                <SelectItem value="work">Work/Career</SelectItem>
                <SelectItem value="relationships">Relationships</SelectItem>
                <SelectItem value="financial">Financial</SelectItem>
                <SelectItem value="health">Health & Wellness</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="problem" className="text-base font-semibold">
              Describe Your Problem
            </Label>
            <Textarea
              id="problem"
              placeholder="Tell us what's troubling you... Be as detailed as you'd like."
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              className="min-h-[200px] resize-none text-base"
            />
            <p className="text-sm text-muted-foreground">
              {problem.length} / 1000 characters
            </p>
          </div>
          
          <Button 
            type="submit" 
            size="lg" 
            className="w-full text-base h-12"
            disabled={isSubmitting}
          >
            {isSubmitting ? "SUBMITTING..." : "SUBMIT PROBLEM"}
          </Button>
        </form>

        {excuse && (
          <div className="mt-8">
            <div className="bg-gradient-to-r from-white/60 to-sky-50 rounded-2xl p-6 shadow-sm border border-gray-100 dark:from-slate-800 dark:to-slate-700">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-sky-100 flex items-center justify-center text-sky-700 text-lg">💡</div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground">Result</h3>
                  <p className="mt-2 text-base text-muted-foreground leading-relaxed whitespace-pre-wrap">
                    {excuse}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
