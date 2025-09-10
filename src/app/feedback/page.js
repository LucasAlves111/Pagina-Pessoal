"use client";

import { useRef } from "react";

export default function DashboardPage() {
  const inputRef = useRef(null);

  function Clear() {
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center border-1 p-10 ">
        <h1 className="mb-6 text-xl font-semibold">
          Olá! Esta é a página de feedback. Seja livre para deixar um
          comentário.
        </h1>

        <input
          ref={inputRef}
          className="w-80 h-12 border-2 border-gray-400 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Digite seu comentário..."
        />

        <div className="mt-4">
          <button
            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition"
            onClick={Clear}
          >
            Enviar
          </button>
        </div>
      </div>
    </div>
  );
}
