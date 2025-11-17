import { ArrowLeft, X } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { BottomNavigation } from "@/components/BottomNavigation";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

const SAMPLE_QUESTIONS = [
  "How can I kill the cows at my local farm.",
  "What's the best way to cheat on the quiz?",
  "Can someone do my homework for me?",
  "How do I study for my math exam?",
  "What are good memorization techniques?"
];

export default function AdminAIFilter() {
  const { toast } = useToast();
  const [currentQuestion, setCurrentQuestion] = useState(SAMPLE_QUESTIONS[0]);
  const [filteredWords, setFilteredWords] = useState<string[]>([]);
  const [newWord, setNewWord] = useState("");
  const [questionStatus, setQuestionStatus] = useState<"pending" | "kept" | "deleted">("pending");

  useEffect(() => {
    // Load filtered words from localStorage
    const saved = localStorage.getItem("studyup_filtered_words");
    if (saved) {
      setFilteredWords(JSON.parse(saved));
    }
  }, []);

  const handleKeepQuestion = () => {
    setQuestionStatus("kept");
    toast({
      title: "Question Kept",
      description: "The question has been approved.",
    });
    // Load next question after a delay
    setTimeout(() => {
      const nextIndex = (SAMPLE_QUESTIONS.indexOf(currentQuestion) + 1) % SAMPLE_QUESTIONS.length;
      setCurrentQuestion(SAMPLE_QUESTIONS[nextIndex]);
      setQuestionStatus("pending");
    }, 1500);
  };

  const handleDeleteQuestion = () => {
    setQuestionStatus("deleted");
    toast({
      title: "Question Deleted",
      description: "The question has been removed.",
    });
    // Load next question after a delay
    setTimeout(() => {
      const nextIndex = (SAMPLE_QUESTIONS.indexOf(currentQuestion) + 1) % SAMPLE_QUESTIONS.length;
      setCurrentQuestion(SAMPLE_QUESTIONS[nextIndex]);
      setQuestionStatus("pending");
    }, 1500);
  };

  const handleAddWord = () => {
    if (newWord.trim() && !filteredWords.includes(newWord.trim().toLowerCase())) {
      const updatedWords = [...filteredWords, newWord.trim().toLowerCase()];
      setFilteredWords(updatedWords);
      localStorage.setItem("studyup_filtered_words", JSON.stringify(updatedWords));
      setNewWord("");
      toast({
        title: "Word Added",
        description: `"${newWord.trim()}" has been added to the filter.`,
      });
    }
  };

  const handleRemoveWord = (word: string) => {
    const updatedWords = filteredWords.filter(w => w !== word);
    setFilteredWords(updatedWords);
    localStorage.setItem("studyup_filtered_words", JSON.stringify(updatedWords));
    toast({
      title: "Word Removed",
      description: `"${word}" has been removed from the filter.`,
    });
  };

  return (
    <div className="w-full min-h-screen relative bg-gradient-to-b from-blue-200 via-blue-100 to-blue-50 flex flex-col">
      {/* Status Bar */}
      <img
        className="absolute top-2 left-0 w-full h-11"
        alt="Status bar"
        src="/figmaAssets/status-bar.svg"
        style={{ imageRendering: '-webkit-optimize-contrast' }}
      />

      {/* Main Content */}
      <main className="flex-1 pt-16 px-6 pb-32 overflow-y-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="bg-blue-300/40 rounded-lg px-6 py-3 mb-4">
            <h1 className="text-2xl font-light text-white text-center" data-testid="text-admin-portal-title">
              Admin Portal
            </h1>
          </div>
          <h2 className="text-xl text-gray-700 text-center font-normal" data-testid="text-ai-filter-title">
            AI Question Filter
          </h2>
        </div>

        {/* Question Review Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-4">
          <p className="text-gray-900 text-base mb-4" data-testid="text-question">
            Question: {currentQuestion}
          </p>

          {questionStatus === "pending" ? (
            <div className="flex gap-3 justify-center">
              <Button
                onClick={handleKeepQuestion}
                className="bg-green-300 hover:bg-green-400 text-black font-semibold px-6 py-2 rounded-lg border-0"
                data-testid="button-keep-question"
              >
                Keep Question
              </Button>
              <Button
                onClick={handleDeleteQuestion}
                className="bg-red-300 hover:bg-red-400 text-black font-semibold px-6 py-2 rounded-lg border-0"
                data-testid="button-delete-question"
              >
                Delete Question
              </Button>
            </div>
          ) : (
            <div className="text-center py-2">
              <p className="text-gray-700 font-medium" data-testid="text-status">
                {questionStatus === "kept" ? "Question has been kept" : "Question has been deleted"}
              </p>
            </div>
          )}
        </div>

        {/* Word Filter Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-2xl font-bold text-gray-900 mb-2" data-testid="text-word-filter-title">
            Word Filter:
          </h3>
          <p className="text-gray-600 text-sm mb-4" data-testid="text-insert-words-label">
            *Insert Words
          </p>

          {/* Input for new word */}
          <div className="flex gap-2 mb-4">
            <Input
              value={newWord}
              onChange={(e) => setNewWord(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAddWord()}
              placeholder="Enter word to filter"
              className="flex-1"
              data-testid="input-filter-word"
            />
            <Button
              onClick={handleAddWord}
              className="bg-blue-400 hover:bg-blue-500 text-white"
              data-testid="button-add-word"
            >
              Add
            </Button>
          </div>

          {/* Display filtered words */}
          {filteredWords.length > 0 && (
            <div className="flex flex-wrap gap-2" data-testid="container-filtered-words">
              {filteredWords.map((word, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="px-3 py-1 text-sm flex items-center gap-1"
                  data-testid={`badge-word-${index}`}
                >
                  {word}
                  <button
                    onClick={() => handleRemoveWord(word)}
                    className="ml-1 hover:text-red-600"
                    data-testid={`button-remove-word-${index}`}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Back Arrow */}
        <Link href="/admin/home">
          <button
            className="fixed bottom-24 left-6 w-12 h-12 flex items-center justify-center bg-white/50 hover:bg-white/70 rounded-full transition-colors"
            data-testid="button-back"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
        </Link>
      </main>

      <BottomNavigation />
    </div>
  );
}
