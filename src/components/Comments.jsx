import { Quote } from "lucide-react";
import { motion } from "framer-motion";

export default function Testimonials() {
  const data = {
    message:
      "Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula.",
    author: "Kathryn Murphy",
    position: "Medical Assistant",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  };

  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto grid items-center gap-12 px-6 lg:px-12 md:grid-cols-2">
        <div>
          <h2 className="mb-2 text-3xl font-bold text-black md:text-4xl">
            Happy Patients
          </h2>
          <h3 className="mb-4 text-lg font-medium text-blue-700">
            Patients Says
          </h3>
          <p className="leading-relaxed text-gray-600">
            Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa
            mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien
            fringilla, mattis ligula consec.
          </p>
        </div>

        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative rounded-xl bg-white p-6 shadow-lg"
        >
          <Quote className="absolute right-4 top-4 h-10 w-10 text-blue-700 opacity-20" />
          <p className="mb-6 text-sm italic leading-relaxed text-gray-700 md:text-base">
            "{data.message}"
          </p>
          <div className="flex items-center gap-4">
            <img
              src={data.avatar}
              alt={data.author}
              className="h-14 w-14 rounded-full object-cover"
            />
            <div>
              <h4 className="text-sm font-semibold text-blue-600 md:text-base">
                — {data.author}
              </h4>
              <p className="text-xs text-gray-500 md:text-sm">{data.position}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
