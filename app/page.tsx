export default function Home() {
  return (
    <div className="w-full overflow-x-hidden">

      {/* Hero Section */}
      <section
        className="relative mt-20 
                   h-auto md:h-[80vh] 
                   aspect-[16/9] md:aspect-auto
                   flex items-center justify-center
                   bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/background.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative flex flex-col items-center justify-center w-full text-center text-white px-4 sm:px-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            VSK 
          </h1>
          <p className="text-base sm:text-lg max-w-2xl">
            he don’t just build structures — we create lasting foundations with expertise and precision.
          </p>
        </div>
      </section>

      {/* About Summary */}
      <section className="py-12 md:py-16 bg-white text-gray-800">
        <div className="max-w-6xl mx-auto text-center px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            About Us
          </h2>
        </div>
      </section>

      {/* Services Highlight */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8">
            Our Services
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white rounded shadow hover:shadow-lg transition">
              <h3 className="text-lg sm:text-xl font-semibold mb-2">
                Trimix Work
              </h3>
            </div>

            <div className="p-6 bg-white rounded shadow hover:shadow-lg transition">
              <h3 className="text-lg sm:text-xl font-semibold mb-2">
                RCC Roads
              </h3>
            </div>

            <div className="p-6 bg-white rounded shadow hover:shadow-lg transition">
              <h3 className="text-lg sm:text-xl font-semibold mb-2">
                Epoxy & VDF Coating
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* Stats / Facts */}
      <section className="bg-black text-white py-12 md:py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center px-4">
          <div>
            <h3 className="text-3xl sm:text-4xl font-bold text-yellow-400">
              1500+
            </h3>
            <p className="text-sm sm:text-base">Total Projects</p>
          </div>

          <div>
            <h3 className="text-3xl sm:text-4xl font-bold text-yellow-400">
              70+
            </h3>
            <p className="text-sm sm:text-base">Staff Members</p>
          </div>

          <div>
            <h3 className="text-3xl sm:text-4xl font-bold text-yellow-400">
              1450+
            </h3>
            <p className="text-sm sm:text-base">On Time Projects</p>
          </div>

          <div>
            <h3 className="text-3xl sm:text-4xl font-bold text-yellow-400">
              25+
            </h3>
            <p className="text-sm sm:text-base">Years Experience</p>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="py-12 md:py-16 bg-gradient-to-r from-blue-400 to-blue-600 text-white text-center px-4">
        <h2 className="text-2xl sm:text-3xl font-bold mb-4">
          Build Strong, Build Smart
        </h2>

        <p className="mb-6 text-sm sm:text-base">
          Contact us today for your construction and flooring needs!
        </p>

        <a
          href="/contact"
          className="inline-block px-6 sm:px-8 py-3 bg-black hover:bg-gray-900 rounded font-semibold transition"
        >
          Contact Us
        </a>
      </section>

    </div>
  );
}