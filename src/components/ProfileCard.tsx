"use client";

import { useState } from "react";

export function ProfileCard() {
  const [following, setFollowing] = useState(false);

  function handleFollow() {
    setFollowing(!following);
  }

  return (
    <div className="w-80 p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
      
      <div className="flex flex-col items-center text-center">
        <img
          src="https://i.pravatar.cc/150"
          alt="Profile"
          className="w-24 h-24 rounded-full mb-4 border-4 border-blue-500"
        />

        <h2 className="text-xl font-bold">Isaias</h2>
        <p className="text-gray-500 mb-4">
          Desenvolvedor Front-end 🚀
        </p>

        <button
          onClick={handleFollow}
          className={`px-4 py-2 rounded-full text-white transition ${
            following ? "bg-gray-500" : "bg-blue-500 hover:bg-blue-600"
          }`}
        >
          {following ? "Seguindo" : "Seguir"}
        </button>
      </div>
    </div>
  );
}