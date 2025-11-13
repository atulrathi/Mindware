import React from "react";
import { FaWhatsapp, FaEnvelope } from "react-icons/fa";

const FloatingContact = () => {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
      {/* Email Icon */}
      <a
        href="mailto:sales@mindware.com"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-white text-blue-700 p-4 rounded-full shadow-lg hover:scale-110 hover:bg-blue-50 transition-all duration-300"
      >
        <FaEnvelope size={22} />
      </a>

      {/* WhatsApp Icon */}
      <a
        href="https://wa.me/919797970004"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 text-white p-4 rounded-full shadow-lg hover:scale-110 hover:bg-green-600 transition-all duration-300"
      >
        <FaWhatsapp size={24} />
      </a>
    </div>
  );
};

export default FloatingContact;
