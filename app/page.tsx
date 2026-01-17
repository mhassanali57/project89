export default function Home() {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-green-900 text-white py-24 px-6">
      
      {/* 🌲 Jungle Background Layers */}
      <div className="absolute inset-0">
        {/* Gradient jungle sky */}
        <div className="absolute inset-0 bg-linear-to-b from-green-800 via-emerald-900 to-green-950"></div>

        {/* Moving leaves */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/leaves.png')] opacity-20 animate-leaves"></div>

        {/* Light fog */}
        <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-black/40 to-transparent"></div>

        {/* Floating light orbs */}
        <span className="absolute top-10 left-20 w-24 h-24 bg-lime-400/20 rounded-full blur-3xl animate-float"></span>
        <span className="absolute bottom-10 right-20 w-32 h-32 bg-emerald-400/20 rounded-full blur-3xl animate-float delay-1000"></span>
      </div>

      {/* 🌿 Content */}
      <div className="relative z-10 text-center max-w-2xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
          Welcome to NatureNest
        </h2>
        <p className="text-green-100 mb-6">
          Discover the beauty of jungles, forests, and wildlife.
          Together we protect nature for future generations.
        </p>

        <button className="bg-lime-500 hover:bg-lime-400 text-green-900 font-bold px-8 py-3 rounded-full transition">
          Explore Nature 🌱
        </button>
      </div>
    </section>
  );
}
