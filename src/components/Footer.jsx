import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden text-white">
      <div
        className="absolute inset-0 h-full w-full bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://meditics.temptics.com/assets/img/footer-2-vector.svg')",
        }}
      />
      <div className="absolute inset-0 h-full w-full bg-blue-950/90" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-12 md:grid-cols-3">
        <div>
          <h2 className="flex items-center gap-2 text-2xl font-bold">
            <span className="text-blue-400">💙</span> Meditics
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-gray-300">
            It is a long established fact that a reader will be distracted by
            the readable content of a page when looking at its layout.
          </p>
          <p className="mt-6 font-semibold">Payment Partners:</p>
          <div className="mt-3 flex gap-3">
            <img
              src="https://meditics.temptics.com/assets/img/payment-method-1.png"
              alt="GPay"
              className="h-7"
            />
            <img
              src="https://meditics.temptics.com/assets/img/payment-method-3.png"
              alt="Apple Pay"
              className="h-7"
            />
            <img
              src="https://meditics.temptics.com/assets/img/payment-method-2.png"
              alt="PayPal"
              className="h-7"
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg"
              alt="Visa"
              className="h-7"
            />
            <img
              src="https://meditics.temptics.com/assets/img/payment-method-5.png"
              alt="MasterCard"
              className="h-7"
            />
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-xl font-semibold">Quick Links</h3>
          <ul className="space-y-2 text-gray-300">
            <li>General Health Check-Ups</li>
            <li>Stress & Lifestyle Counseling</li>
            <li>Vaccinations & Immunizations</li>
            <li>Referral to Specialists</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xl font-semibold">Join The Newsletter</h3>
          <p className="mb-4 text-sm text-gray-300">
            Want to be notified about our services? Just sign up and we'll send
            you a notification by email.
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Your Email Address"
              className="w-full rounded-l-full border border-gray-300 bg-white px-4 py-2 text-black focus:outline-none"
            />
            <button className="rounded-r-full bg-blue-500 px-5 py-2 text-white transition hover:bg-blue-600">
              SUBSCRIBE
            </button>
          </div>
        </div>
      </div>

      <div className="relative mt-6 flex flex-col items-center justify-between gap-3 border-t border-gray-600 px-6 py-4 text-sm text-gray-300 md:flex-row">
        <p>© Meditics 2025. All Rights Reserved.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-white">
            <FaFacebookF />
          </a>
          <a href="#" className="hover:text-white">
            <FaTwitter />
          </a>
          <a href="#" className="hover:text-white">
            <FaInstagram />
          </a>
          <a href="#" className="hover:text-white">
            <FaYoutube />
          </a>
        </div>
        <div className="flex gap-4">
          <a href="#" className="hover:text-white">
            Terms of use
          </a>
          <a href="#" className="hover:text-white">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}
