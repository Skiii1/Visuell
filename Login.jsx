import React from "react";

export default function Login({ onLogin }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm border"
        style={{ borderColor: "#328cab" }}
      >
        <h2
          className="text-2xl font-bold text-center mb-6"
          style={{ color: "#328cab" }}
        >
          Visuell - Acceso
        </h2>

        <input
          className="w-full p-2 border rounded mb-3"
          placeholder="Usuario"
        />
        <input
          type="password"
          className="w-full p-2 border rounded mb-3"
          placeholder="Contraseña"
        />

        <button
          onClick={onLogin}
          className="w-full p-2 rounded text-white"
          style={{ backgroundColor: "#328cab" }}
        >
          Entrar
        </button>
      </div>
    </div>
  );
}
