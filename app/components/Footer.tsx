"use client";

import React from "react";
import Link from "next/link";
import { FaFacebookF, FaTwitter, FaInstagram, FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full">

      {/* Top Footer Section */}
      <div className="bg-gray-100 border-t">
        <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-8">

          {/* Logo + About */}
          <div>
            <img
              src="/vsklogo.png"
              alt="VSK Constructions"
              className="h-20 mb-4"
            />
            <p className="text-gray-600 text-sm">
              VSK Constructions provides high-quality construction services
              including Trimix Flooring, RCC Roads, Epoxy Flooring and more.
            </p>

            <div className="flex gap-4 mt-4 text-lg">
              <a href="#" className="hover:text-yellow-500 transition">
                <FaFacebookF />
              </a>
              <a href="#" className="hover:text-yellow-500 transition">
                <FaTwitter />
              </a>
              <a
                href="https://www.instagram.com/vskconstruction2004"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-yellow-500 transition"
              >
                <FaInstagram />
              </a>
              <a href="#" className="hover:text-yellow-500 transition">
                <FaGithub />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-600">
              <li><Link href="/" className="hover:text-yellow-500">Home</Link></li>
              <li><Link href="/about" className="hover:text-yellow-500">About</Link></li>
              <li><Link href="/services" className="hover:text-yellow-500">Services</Link></li>
              <li><Link href="/contact" className="hover:text-yellow-500">Contact</Link></li>
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2 text-gray-600">
              <li>Trimix Flooring</li>
              <li>RCC Roads</li>
              <li>Epoxy Flooring</li>
              <li>Industrial Construction</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact Info</h3>
            <p className="text-gray-600 mb-2">
              <strong>Phone:</strong> +91 7874152686
            </p>
            <p className="text-gray-600 mb-2">
              <strong>Email:</strong> vskconstruction32@gmail.com
            </p>
            <p className="text-gray-600">
              <strong>GST:</strong> 24AQCPN6691E1ZS
            </p>
          </div>

        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="bg-black text-white text-center py-4 text-sm">
        Copyright © 2026, Designed & Developed by{" "}
        <a
          href="https://techstrota.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-yellow-400 hover:underline"
        >
          Techstrota 🫶
        </a>
      </div>

    </footer>
  );
}