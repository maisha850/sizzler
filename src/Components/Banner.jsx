import Link from "next/link";

const Banner = () => {
  return (
    <section className="relative w-full h-[90vh] px bg-[url('https://images.unsplash.com/photo-1600891964599-f61ba0e24092')] bg-cover bg-center">
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
        <div className="text-white max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-wide">
            SIZZLED
          </h1>

          <p className="mt-4 text-lg md:text-xl text-gray-200">
            Where Flavor Meets Fire 🔥
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/foods"
              className="px-8 py-3 bg-orange-500 hover:bg-orange-600 rounded-full font-semibold transition"
            >
              View Menu
            </Link>

            <button
              
              className="px-8 py-3 border border-white rounded-full font-semibold hover:bg-white hover:text-black transition"
            >
              Book a Table
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
