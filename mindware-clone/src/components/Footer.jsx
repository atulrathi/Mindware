import React from "react";

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white py-6 text-center">
      <p className="text-sm">
        &copy; {new Date().getFullYear()} Mindware Infotech — Empowering Businesses with Reliable IT Solutions.
      </p>
    </footer>
  );
};

export default Footer;
