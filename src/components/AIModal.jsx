import React, { useState } from "react";
import axios from "axios";
import { X, Sparkles, Loader2 } from "lucide-react";

const AIModal = ({ recipe, onClose }) => {
  const [aiLoading, setAiLoading] = useState(false);
  const [aiContent, setAiContent] = useState("");

  const handleAISimplify = async () => {
    setAiLoading(true);
    try {
      const res = await axios.post(
        "http://localhost:5000/api/recipes/ai-explain",
        {
          recipeName: recipe.name,
          instructions: recipe.instructions,
        }
      );
      setAiContent(res.data.explanation);
    } catch (err) {
      setAiContent(
        "Error: AI could not process this request. Check your API key."
      );
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full"
        >
          <X size={24} />
        </button>

        <div className="p-8">
          <h2 className="text-3xl font-bold mb-2">{recipe.name}</h2>
          <div className="flex gap-2 mb-6">
            {recipe.tags.map((tag) => (
              <span
                key={tag}
                className="bg-indigo-50 text-indigo-600 text-xs px-2 py-1 rounded"
              >
                #{tag}
              </span>
            ))}
          </div>

          <h4 className="font-bold text-gray-800 mb-2">Ingredients:</h4>
          <ul className="list-disc list-inside mb-6 text-gray-600">
            {recipe.ingredients.map((ing, i) => (
              <li key={i}>{ing}</li>
            ))}
          </ul>

          <h4 className="font-bold text-gray-800 mb-2">
            Original Instructions:
          </h4>
          <p className="text-gray-600 mb-8">{recipe.instructions}</p>

          <div className="border-t pt-6">
            <button
              onClick={handleAISimplify}
              disabled={aiLoading}
              className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:opacity-90 transition-all disabled:opacity-50"
            >
              {aiLoading ? (
                <Loader2 className="animate-spin" />
              ) : (
                <Sparkles size={20} />
              )}
              Ask AI to Simplify Steps
            </button>

            {aiContent && (
              <div className="mt-6 p-5 bg-purple-50 rounded-xl border border-purple-100">
                <h5 className="font-bold text-purple-800 mb-2">
                  AI Simplified Version:
                </h5>
                <div className="text-purple-900 whitespace-pre-wrap leading-relaxed">
                  {aiContent}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIModal;
