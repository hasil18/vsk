export default function About() {
  return (
    <div className="w-full overflow-hidden">

      {/* Hero Section */}
      <div
        className="
        relative
        mt-20
        h-auto md:h-[80vh]
        min-h-[300px]
        flex items-center justify-center
        bg-contain md:bg-cover
        bg-center
        bg-no-repeat
        "
        style={{
          backgroundImage: "url('/background.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative text-center text-white px-4 py-20 md:py-0">
          <h1 className="text-3xl md:text-5xl font-bold">ABOUT US</h1>
          <p className="mt-4 text-base md:text-lg">
            Building the Future with Strength & Trust
          </p>
        </div>
      </div>

      {/* Who We Are Section */}
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-xl md:text-2xl font-bold mb-4">WHO WE ARE</h2>
          <p className="text-gray-600 leading-relaxed text-sm md:text-base">
            We are specialists in high-quality construction solutions
            delivering strong, durable and modern infrastructure.
            Our team ensures excellence in every project through
            professional engineering, leadership and innovation.
          </p>
          <p className="text-gray-600 mt-4 text-sm md:text-base">
            With years of experience, we provide residential,
            commercial and industrial construction services
            maintaining the highest standards of quality.
          </p>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1521791136064-7986c2920216"
            alt="Leadership"
            className="w-full h-auto rounded shadow-lg"
          />
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="bg-gray-100 py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="bg-white p-6 md:p-8 shadow-lg rounded">
            <h3 className="text-lg md:text-xl font-bold mb-4 text-yellow-500">
              OUR MISSION
            </h3>
            <p className="text-gray-600 text-sm md:text-base">
              To deliver high-quality construction solutions with safety,
              integrity, innovation and long-term value for our clients.
            </p>
          </div>

          <div className="bg-white p-6 md:p-8 shadow-lg rounded">
            <h3 className="text-lg md:text-xl font-bold mb-4 text-yellow-500">
              OUR VISION
            </h3>
            <p className="text-gray-600 text-sm md:text-base">
              To become a trusted leader in modern infrastructure development
              recognized for excellence, reliability and sustainability.
            </p>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <h2 className="text-xl md:text-2xl font-bold text-center mb-10 md:mb-12">
          WHY CHOOSE US
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <h4 className="font-bold text-base md:text-lg mb-2">
              Experienced Engineers
            </h4>
            <p className="text-gray-600 text-sm">
              Skilled professionals with years of industry expertise.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-base md:text-lg mb-2">
              On-Time Delivery
            </h4>
            <p className="text-gray-600 text-sm">
              We complete projects within deadlines without compromise.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-base md:text-lg mb-2">
              Quality Materials
            </h4>
            <p className="text-gray-600 text-sm">
              Using premium materials to ensure durability and safety.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-base md:text-lg mb-2">
              Safety First
            </h4>
            <p className="text-gray-600 text-sm">
              Strict safety standards followed in every project.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-black text-white py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 md:px-6 grid grid-cols-2 md:grid-cols-4 text-center gap-8">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-yellow-400">
              1500+
            </h3>
            <p className="mt-2 text-xs md:text-sm uppercase">
              Total Projects
            </p>
          </div>

          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-yellow-400">
              70+
            </h3>
            <p className="mt-2 text-xs md:text-sm uppercase">
              Staff Members
            </p>
          </div>

          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-yellow-400">
              1450+
            </h3>
            <p className="mt-2 text-xs md:text-sm uppercase">
              On Time Project
            </p>
          </div>

          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-yellow-400">
              25+
            </h3>
            <p className="mt-2 text-xs md:text-sm uppercase">
              City Experience
            </p>
          </div>
        </div>
      </div>

      {/* Our Process */}
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <h2 className="text-xl md:text-2xl font-bold text-center mb-10 md:mb-12">
          OUR PROCESS
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <h4 className="font-bold mb-2">01. Planning</h4>
            <p className="text-gray-600 text-sm">
              Understanding client needs and project requirements.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-2">02. Design</h4>
            <p className="text-gray-600 text-sm">
              Creating modern and practical design solutions.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-2">03. Construction</h4>
            <p className="text-gray-600 text-sm">
              Executing projects with precision and quality.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-2">04. Delivery</h4>
            <p className="text-gray-600 text-sm">
              Timely completion with client satisfaction.
            </p>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="bg-black text-white py-16 md:py-20 text-center px-4">
        <h2 className="text-xl md:text-3xl font-bold mb-6">
          Let’s Build Something Great Together
        </h2>
        <button className="bg-yellow-400 text-black px-6 md:px-8 py-3 font-semibold rounded">
          Contact Us
        </button>
      </div>

    </div>
  );
}