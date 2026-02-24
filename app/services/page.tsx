"use client";

export default function Services() {
  const services = [
    {
      title: "Trimix Flooring",
      desc: "High-strength vacuum dewatered concrete flooring for industrial and commercial projects.",
      image: "/services.jpg",
    },
    {
      title: "RCC Roads",
      desc: "Heavy-duty reinforced cement concrete roads built for durability and low maintenance.",
      image: "/services2.jpg",
    },
    {
      title: "Laser Screed Flooring",
      desc: "Precision laser screed technology for perfectly level and smooth concrete surfaces.",
      image: "/Laser Screed Flooring.jpg",
    },
    {
      title: "Epoxy Flooring",
      desc: "Chemical-resistant and glossy epoxy coating solutions for industrial floors.",
      image: "/Epoxy Flooring.jpg",
    },
    {
      title: "VDF Flooring",
      desc: "Vacuum Dewatered Flooring for improved strength and surface finish.",
      image: "/VDF Flooring.jpg",
    },
    {
      title: "General Construction",
      desc: "Complete construction solutions for residential and commercial buildings.",
      image: "/General Construction.jpg",
    },
  ];

  return (
    <div className="w-full overflow-x-hidden">

      {/* HERO SECTION */}
      <section className="
        relative
        mt-20
        h-auto md:h-[600px]
        aspect-[16/9] md:aspect-auto
        bg-[url('/background.jpg')]
        bg-cover bg-center bg-no-repeat
        flex items-center justify-center px-4
      ">
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative text-center text-white">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-wide">
            Our Services
          </h1>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-500"
              >
                <div className="overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-48 sm:h-52 md:h-56 object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>

                <div className="p-5 sm:p-6 text-center">
                  <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-700 text-white py-12 sm:py-16 md:py-20 text-center px-4">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
          Need Construction Services?
        </h2>
        <p className="mb-6 sm:mb-8 text-gray-300 text-sm sm:text-base max-w-2xl mx-auto">
          Contact VSK Constructions today for reliable and quality solutions.
        </p>
        <a
          href="/contact"
          className="inline-block bg-yellow-400 text-black px-6 sm:px-8 py-3 rounded-full font-semibold hover:bg-yellow-500 transition duration-300"
        >
          Contact Us
        </a>
      </section>

    </div>
  );
}