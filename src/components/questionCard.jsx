export default function QuestionCard({ text, index }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-4 my-2 border border-gray-100 hover:shadow-lg transition">
      <h3 className="text-gray-800 font-medium">
        <span className="text-blue-500 font-bold">{index + 1}.</span> {text}
      </h3>
    </div>
  );
}
