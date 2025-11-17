import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  onExampleClick: (question: string) => void;
}

const exampleQuestions = [
  "Explain photosynthesis in simple terms",
  "How do I solve quadratic equations?",
  "What caused the American Revolution?",
  "What's the difference between mitosis and meiosis?",
];

export default function EmptyState({ onExampleClick }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full px-4 py-12" data-testid="empty-state">
      <div className="flex flex-col items-center gap-6 max-w-2xl">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
          <Sparkles className="w-8 h-8 text-primary" />
        </div>
        
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-semibold text-foreground">
            Ready to help with your studies!
          </h1>
          <p className="text-base text-muted-foreground">
            Ask academic questions on any subject. Non-academic questions will not be answered.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full mt-4">
          {exampleQuestions.map((question, index) => (
            <Button
              key={index}
              variant="outline"
              className="h-auto py-3 px-4 text-left justify-start whitespace-normal hover-elevate active-elevate-2"
              onClick={() => onExampleClick(question)}
              data-testid={`button-example-${index}`}
            >
              <span className="text-sm">{question}</span>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
