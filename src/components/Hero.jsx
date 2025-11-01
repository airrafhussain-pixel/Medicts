import React from "react";
import { motion } from "framer-motion";
import { FaFacebookF, FaTwitter, FaYoutube, FaInstagram } from "react-icons/fa";

export default function HeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-between overflow-hidden bg-blue-950 px-6 py-16 text-white md:flex-row md:px-16">
      <div className="max-w-xl">
        <span className="rounded-full border border-green-400 px-3 py-1 text-sm font-semibold text-green-400">
          ❤️ Hi I Am
        </span>
        <h1 className="mt-4 text-4xl font-bold leading-snug md:text-5xl">
          Meet Dr. Tushar Raja <br /> — Your Trusted Healthcare Partner
        </h1>
        <p className="mt-4 text-lg text-gray-300">
          Dr. Tushar is a highly experienced and compassionate{" "}
          <span className="italic">
            [General Physician / Cardiologist / Dermatologist]
          </span>{" "}
          dedicated to patient care.
        </p>
        <div className="mt-6 flex gap-4">
          <button className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow hover:bg-blue-700">
            Book Appointment
          </button>
          <button className="rounded-lg border border-white px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-blue-950">
            View Schedule
          </button>
        </div>
      </div>

      <div className="relative mt-10 flex flex-row items-start gap-6 md:mt-0">
        <motion.img
          src="/cross.png"
          alt="Cross"
          className="absolute inset-0 z-0 m-auto h-[200px] w-[200px] opacity-20 sm:h-[300px] sm:w-[300px] md:h-[400px] md:w-[400px] lg:h-[500px] lg:w-[500px]"
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <img
          src="/banner-img.png"
          alt="Doctor"
          className="relative z-10 w-[300px] rounded-lg drop-shadow-lg md:w-[400px]"
        />
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="z-20 mx-auto -mt-4 max-w-xs rounded-lg bg-blue-800 p-4 shadow-md md:mx-0 md:-mt-12"
        >
          <p className="text-sm italic md:text-base">
            "My mission is to treat every patient with care, respect, and the
            highest standard of medical knowledge"
          </p>
          <p className="mt-2 text-sm font-semibold text-lime-400 md:text-base">
            — Robel Roy, USY
          </p>
        </motion.div>
      </div>

      <div className="absolute right-4 top-1/2 hidden -translate-y-1/2 flex-col gap-3 md:flex">
        <a
          href="#"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-700 transition hover:bg-blue-800"
        >
          <FaFacebookF />
        </a>
        <a
          href="#"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-700 transition hover:bg-blue-800"
        >
          <FaTwitter />
        </a>
        <a
          href="#"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-700 transition hover:bg-blue-800"
        >
          <FaYoutube />
        </a>
        <a
          href="#"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-700 transition hover:bg-blue-800"
        >
          <FaInstagram />
        </a>
      </div>

      <div className="mt-6 flex justify-center gap-4 md:hidden">
        <a
          href="#"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-700 transition hover:bg-blue-800"
        >
          <FaFacebookF />
        </a>
        <a
          href="#"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-700 transition hover:bg-blue-800"
        >
          <FaTwitter />
        </a>
        <a
          href="#"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-700 transition hover:bg-blue-800"
        >
          <FaYoutube />
        </a>
        <a
          href="#"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-700 transition hover:bg-blue-800"
        >
          <FaInstagram />
        </a>
      </div>
    </section>
  );
}
