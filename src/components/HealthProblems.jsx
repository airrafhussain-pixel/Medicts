import React from "react";

export default function EmergencyBanner() {
  return (
    <section className="bg-blue-950 px-6 py-16 text-white md:px-16">
      <div className="flex flex-col items-center justify-between text-center md:flex-row md:text-left">
        <div>
          <span className="mb-4 inline-flex items-center rounded-full border border-green-400 px-3 py-1 text-sm font-semibold text-green-400">
            💚 Do You Need Emergency Care
          </span>
          <h2 className="text-2xl font-bold md:text-4xl">
            Do You Have Health Problems
          </h2>
        </div>
        <div className="mt-6 md:mt-0">
          <a
            href="#"
            className="inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow hover:bg-blue-700"
          >
            I Need Help →
          </a>
        </div>
      </div>
      <div className="mt-10 border-t border-gray-600" />
    </section>
  );
}
