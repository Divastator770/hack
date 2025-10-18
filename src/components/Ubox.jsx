import { useState } from "react";

export default function InputBox({ onSubmit }) {
  const [value, setValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) return;
    onSubmit(value);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-2 items-center bg-white shadow-md p-4 rounded-xl"
    >
      <input
        type="text"
        className="flex-1 border border-gray-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
        placeholder="Masalan: Fizika testlari..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Boshlash
      </button>
    </form>
  );
}
