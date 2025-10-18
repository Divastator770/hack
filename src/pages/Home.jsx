import { useState } from "react";
import useInfiniteQuestions from "../hooks/UseInfinite";
import InputBox from "../components/Ubox";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const { questions, fetchQuestions, stopped, loading, setStopped } =
    useInfiniteQuestions(prompt);

  const handleStart = (topic) => {
    setPrompt(topic);
    setStopped(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          🧠 AI Quiz Generator
        </h1>

        <InputBox onSubmit={handleStart} />

        {prompt && (
          <div className="mt-6">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-lg font-semibold text-gray-700">
                Mavzu: <span className="text-blue-600">{prompt}</span>
              </h2>
              {!stopped && (
                <button
                  onClick={() => setStopped(true)}
                  className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition"
                >
                  To‘xtatish
                </button>
              )}
            </div>

            <InfiniteScroll
              dataLength={questions.length}
              next={fetchQuestions}
              hasMore={!stopped}
              loader={
                <p className="text-center text-gray-500 my-4">
                  Yangi savollar yuklanmoqda...
                </p>
              }
              endMessage={
                <p className="text-center text-gray-400 mt-6">
                  ⏹ Savol oqimi to‘xtatildi.
                </p>
              }
            >
              {questions.map((q, i) => (
                <QuestionCard key={i} text={q} index={i} />
              ))}
            </InfiniteScroll>

            {loading && (
              <p className="text-center text-gray-500 mt-4">
                🔄 AI o‘ylayapti...
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
