import React from "react";
import { Phone, Clock, Mail } from "lucide-react";

export default function Topbar() {
  return (
    <div className="hidden w-full overflow-hidden bg-blue-950 text-sm text-white md:flex">
      <div className="clip-diagonal relative flex w-2/5 items-center gap-6 bg-blue-600 px-6 py-2">
        <span className="flex items-center gap-2">
          <Phone size={16} /> Helpline: +208-6666-0112
        </span>
        <span className="flex items-center gap-2">
          <Clock size={16} /> Mon - Fri 8.00 am - 6.00 pm
        </span>
      </div>
      <div className="flex flex-1 items-center justify-end px-6 py-2">
        <span className="flex items-center gap-2">
          <Mail size={16} /> info@example.com
        </span>
      </div>
    </div>
  );
}
