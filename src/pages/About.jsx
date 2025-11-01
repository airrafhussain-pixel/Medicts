import React from "react";
import { FaUserMd, FaHospitalUser, FaHeartbeat } from "react-icons/fa";
import Comments from "../components/Comments";
import Footer from "../components/Footer";

export default function AboutUs() {
  return (
    <section className="w-full">
      <div className="relative bg-gradient-to-r from-blue-900 to-blue-950 text-white text-center py-20 overflow-hidden">
        <div className="relative inline-block">
          <img
            src="/cross.png"
            alt="cross"
            className="absolute -left-24 top-[60%] -translate-y-1/2 w-20 opacity-70"
          />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
        </div>
        <p className="text-sm md:text-base mt-2">
          Home <span className="mx-2">&gt;</span> About
        </p>
        <img src="/cross.png" alt="cross" className="absolute top-6 left-6 w-12 opacity-40" />
        <img src="/cross.png" alt="cross" className="absolute bottom-6 right-6 w-12 opacity-40" />
        <img src="/cross.png" alt="cross" className="absolute top-10 right-10 w-14 opacity-30" />
        <img src="/cross.png" alt="cross" className="absolute bottom-10 left-20 w-14 opacity-30" />
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-12 px-6 md:px-16 py-20 bg-white">
        <div className="relative w-full md:w-1/2 flex justify-center">
          <img
            src="https://meditics.temptics.com/assets/img/about-2-img-1.jpg"
            alt="Committed Care"
            className="rounded-2xl shadow-lg w-[70%] object-cover"
          />
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaJ2FhBmo_iJYU7rWs1rsVbCylYbudiZfcoA&s"
            alt="Committed Care Small"
            className="absolute -top-8 right-[15%] w-[35%] rounded-xl shadow-md"
          />
        </div>

        <div className="w-full md:w-1/2">
          <p className="text-blue-600 font-semibold mb-2 uppercase">About Us</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-snug">
            Committed to Your Care Every Step of the Way
          </h2>
          <p className="text-gray-600 mb-6">
            With a team of world-class doctors, experienced nurses, and dedicated
            healthcare professionals, we are committed to delivering compassionate,
            high-quality medical care to every patient.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            {[
              "Highly Qualified Specialists",
              "Advanced Medical Equipment",
              "Safe, Comfortable Environment",
              "24/7 Emergency Services",
              "Patient-Centered Approach",
              "Affordable, Transparent Pricing",
            ].map((point, i) => (
              <li key={i} className="flex items-center gap-2 font-semibold">
                <span className="w-3 h-3 bg-blue-600 rounded-full inline-block"></span>
                {point}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4 mb-6">
            <img
              src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/..."
              alt="CEO"
              className="w-14 h-14 rounded-full border"
            />
            <div>
              <p className="font-bold text-gray-800">Dr. John Doe</p>
              <p className="text-sm text-gray-500">CEO, Founder Of CarePoint</p>
            </div>
            <img
              src="https://meditics.temptics.com/assets/img/signature.png"
              alt="Signature"
              className="h-10 ml-auto"
            />
          </div>

          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-blue-700 transition">
            More About →
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-12 px-6 md:px-16 py-20 bg-blue-950 text-white">
        <div className="relative w-full md:w-1/2 flex justify-center">
          <img
            src="https://meditics.temptics.com/assets/img/about-2-img-2.jpg"
            alt="Why Choose Us"
            className="shadow-lg w-[70%] object-cover"
          />
          <img
            src="https://media.istockphoto.com/id/1094388752/photo/female-doctor-pushing-senior-patient-on-wheelchair.jpg?s=612x612&w=0&k=20&c=eEW5Q64Vi5ClVLQHt0hBv_F7mfeHR2z9t-wkNVYedu8="
            alt="Why Choose Us Small"
            className="absolute -bottom-8 right-[15%] w-[35%] rounded-xl shadow-md"
          />
        </div>

        <div className="w-full md:w-1/2">
          <p className="text-blue-300 font-semibold mb-2 uppercase">Why Choose Us</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-snug">
            Where Compassion Meets Excellence
          </h2>
          <p className="text-gray-200 mb-6">
            That's why we are committed to delivering world-class medical
            services with compassion, innovation, and integrity — putting your
            health and comfort first.
          </p>

          <div className="space-y-6 mb-6">
            <div className="flex items-start gap-4">
              <div className="bg-white text-blue-950 p-3 rounded-full">
                <FaUserMd size={22} />
              </div>
              <div>
                <h4 className="font-bold text-lg">Personalized Patient Care</h4>
                <p className="text-gray-300">
                  Our team includes highly trained doctors, nurses, and
                  specialists, each dedicated to providing the best possible care.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-white text-blue-950 p-3 rounded-full">
                <FaHospitalUser size={22} />
              </div>
              <div>
                <h4 className="font-bold text-lg">World-Class Medical Experts</h4>
                <p className="text-gray-300">
                  Our team includes highly trained doctors, nurses, and
                  specialists, each dedicated to providing the best possible care.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-white text-blue-950 p-3 rounded-full">
                <FaHeartbeat size={22} />
              </div>
              <div>
                <h4 className="font-bold text-lg">Compassionate Approach</h4>
                <p className="text-gray-300">
                  We treat every patient with empathy and ensure their comfort
                  throughout their journey.
                </p>
              </div>
            </div>
          </div>

          <button className="bg-white text-blue-950 px-6 py-3 rounded-lg font-semibold shadow hover:bg-gray-200 transition">
            Learn More →
          </button>
        </div>
      </div>

      <Comments />
      <Footer />
    </section>
  );
}
