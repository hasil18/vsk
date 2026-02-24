"use client";
import { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaCommentDots,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (data.success) {
      alert("Message Sent Successfully!");
      setForm({ name: "", email: "", phone: "", message: "" });
    } else {
      alert("Failed to send message.");
    }

    setLoading(false);
  };

  return (
    <div className="w-full overflow-x-hidden">

      {/* HERO SECTION (NO EXTRA SPACE) */}
      <section
        className="
        relative mt-16
        h-[300px] sm:h-[400px] md:h-[600px]
        bg-cover
        bg-center
        bg-no-repeat
        flex items-center justify-center
        "
        style={{
          backgroundImage: "url('/background.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative text-center text-white px-4 max-w-3xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide uppercase">
            Get In Touch
          </h1>
          <p className="mt-4 text-sm sm:text-base md:text-lg text-gray-300">
            We build excellence. Let’s discuss your next project and bring your vision to life.
          </p>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="bg-gray-100 py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid gap-10 md:gap-12 lg:grid-cols-2">

          {/* FORM CARD */}
          <div className="bg-white/70 backdrop-blur-lg shadow-2xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 border border-gray-200">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">
              Send Us a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">

              <div className="relative">
                <FaUser className="absolute left-4 top-4 text-gray-400" />
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full pl-12 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-yellow-400 focus:outline-none transition"
                />
              </div>

              <div className="relative">
                <FaEnvelope className="absolute left-4 top-4 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full pl-12 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-yellow-400 focus:outline-none transition"
                />
              </div>

              <div className="relative">
                <FaPhone className="absolute left-4 top-4 text-gray-400" />
                <input
                  type="text"
                  name="phone"
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  className="w-full pl-12 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-yellow-400 focus:outline-none transition"
                />
              </div>

              <div className="relative">
                <FaCommentDots className="absolute left-4 top-4 text-gray-400" />
                <textarea
                  name="message"
                  placeholder="Your Message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  className="w-full pl-12 pr-4 py-3 h-28 sm:h-32 border rounded-xl focus:ring-2 focus:ring-yellow-400 focus:outline-none transition"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-yellow-400 text-black py-3 rounded-xl font-semibold hover:bg-black hover:text-white transition-all duration-300"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>

          {/* CONTACT INFO */}
          <div className="bg-gray-900 text-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl flex flex-col justify-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">
              Contact Information
            </h2>

            <div className="space-y-5 sm:space-y-6 text-gray-300">

              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-yellow-400 text-xl" />
                <p>Surat, Gujarat, India</p>
              </div>

              <div className="flex items-center gap-4">
                <FaPhone className="text-yellow-400 text-xl" />
                <p>+91 98765 43210</p>
              </div>

              <div className="flex items-center gap-4">
                <FaEnvelope className="text-yellow-400 text-xl" />
                <p>info@vskconstructions.com</p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* MAP */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border">
            <iframe
              src="https://www.google.com/maps?q=Surat,Gujarat&output=embed"
              width="100%"
              height="350"
              className="sm:h-[400px] md:h-[500px]"
              style={{ border: 0 }}
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>

    </div>
  );
}