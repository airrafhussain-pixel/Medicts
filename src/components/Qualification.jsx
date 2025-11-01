import React from "react";

export default function Qualifications() {
  const awards = [
    "https://meditics.temptics.com/assets/img/award-1.svg",
    "https://meditics.temptics.com/assets/img/award-2.svg",
    "https://meditics.temptics.com/assets/img/award-3.svg",
    "https://meditics.temptics.com/assets/img/award-4.svg",
    "https://meditics.temptics.com/assets/img/award-5.svg",
    "https://meditics.temptics.com/assets/img/award-6.svg",
  ];

  return (
    <section className="relative overflow-hidden bg-white px-6 py-16 text-center md:px-16">
      <img
        src="https://meditics.temptics.com/assets/img/qualification-vector-2.svg"
        alt="bg-left"
        className="absolute left-0 top-1/2 w-40 -translate-y-1/2 opacity-20 md:w-60 pointer-events-none"
      />
      <img
        src="https://meditics.temptics.com/assets/img/qualification-vector-2.svg"
        alt="bg-right"
        className="absolute right-0 top-1/2 w-40 -translate-y-1/2 opacity-20 md:w-60 pointer-events-none"
      />

      <div className="relative z-10 mb-4 inline-flex items-center rounded-full border border-blue-600 px-3 py-1 text-sm font-semibold text-blue-600">
        💙 My Qualification
      </div>

      <h2 className="relative z-10 mb-10 text-2xl font-bold md:text-3xl">
        My Qualification & Awards
      </h2>

      <div className="relative z-10 mb-12 grid w-full grid-cols-1 gap-8 sm:grid-cols-2">
        {[1, 2, 3, 4].map((_, idx) => (
          <div
            key={idx}
            className="w-full rounded-lg bg-gray-100 p-6 text-center shadow transition hover:shadow-md"
          >
            <h3 className="text-lg font-semibold">Oxford University</h3>
            <p className="text-sm text-gray-600">Jan 2014 - Dec 2018</p>
            <p className="mt-2 font-medium text-gray-800">
              Bachelor of Medicine & Bachelor of Surgery (MBBS)
            </p>
          </div>
        ))}
      </div>

      <div className="relative z-10 flex flex-wrap items-center justify-center gap-6">
        {awards.map((link, idx) => (
          <div
            key={idx}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-200"
          >
            <img
              src={link}
              alt={`award-${idx + 1}`}
              className="h-10 w-10 object-contain"
            />
          </div>
        ))}
      </div>

      <div className="relative z-10 mt-8">
        <a
          href="#"
          className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow hover:bg-blue-700"
        >
          View All Awards →
        </a>
      </div>
    </section>
  );
}
