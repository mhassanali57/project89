import React from "react";

const Header = () => {
  return (
    <header className="bg-linear-to-r from-green-700 via-emerald-600 to-lime-500 text-white">
      <div className="container mx-auto flex items-center gap-4 px-6 py-5">
        <div className="h-12 w-12 bg-white text-green-700 rounded-full flex items-center justify-center font-bold shadow">
          🌳
        </div>
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold">
            NatureNest
          </h1>
          <p className="text-sm opacity-90">
            Protect Forests, Protect Life
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;
