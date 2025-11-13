import React from "react";
import { FaLaptopCode, FaServer, FaCloud, FaShieldAlt } from "react-icons/fa";

const AboutMindware = () => {
  return (
    <section className="bg-gradient-to-b from-white via-gray-50 to-white py-20 px-6">
      <div className="max-w-6xl mx-auto text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          More Than Just an IT Provider — We’re Your Technology Partner
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
          At <span className="font-semibold text-blue-700">Mindware Technologies</span>, we simplify complex IT challenges with
          innovative, reliable, and future-ready technology solutions. Our
          mission is to empower businesses, institutions, and enterprises with
          seamless digital transformation.
        </p>
      </div>

      {/* Four-Column Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-6xl mx-auto text-center mb-16">
        <div className="p-6 bg-white shadow-sm rounded-xl hover:shadow-md transition">
          <FaLaptopCode className="text-blue-600 text-4xl mx-auto mb-4" />
          <h3 className="font-semibold text-lg mb-2">IT Products & Licensing</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Laptops, desktops, and licensed software from trusted brands like
            Microsoft, Adobe, Cisco, HP, and Lenovo — all under one roof.
          </p>
        </div>

        <div className="p-6 bg-white shadow-sm rounded-xl hover:shadow-md transition">
          <FaServer className="text-blue-600 text-4xl mx-auto mb-4" />
          <h3 className="font-semibold text-lg mb-2">Infrastructure Solutions</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Servers, storage, firewalls, and networking from HP, Dell, Fortinet,
            and Juniper — engineered for performance and scalability.
          </p>
        </div>

        <div className="p-6 bg-white shadow-sm rounded-xl hover:shadow-md transition">
          <FaCloud className="text-blue-600 text-4xl mx-auto mb-4" />
          <h3 className="font-semibold text-lg mb-2">Cloud & Collaboration</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            End-to-end deployment of Microsoft 365, Azure, and Google Workspace
            to modernize your business infrastructure.
          </p>
        </div>

        <div className="p-6 bg-white shadow-sm rounded-xl hover:shadow-md transition">
          <FaShieldAlt className="text-blue-600 text-4xl mx-auto mb-4" />
          <h3 className="font-semibold text-lg mb-2">Security & Compliance</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Enterprise-grade cybersecurity, antivirus, and firewall solutions to
            protect your data and ensure business continuity.
          </p>
        </div>
      </div>

      {/* About Section */}
      <div className="max-w-6xl mx-auto text-gray-700 leading-relaxed space-y-6 text-justify">
        <p>
          For over a decade, Mindware Technologies has been a trusted IT partner
          for organizations across India. We deliver innovative and cost-effective
          technology solutions that empower businesses to focus on what matters
          most — growth and innovation.
        </p>

        <p>
          We specialize in offering <span className="font-semibold text-blue-700">software licensing, IT hardware, cloud computing,
          and infrastructure solutions</span> to clients in enterprise,
          government, and education sectors. With experienced account managers
          and certified consultants, Mindware ensures transparency and efficiency
          at every step.
        </p>

        <p>
          As a <span className="font-semibold text-blue-700">Microsoft Cloud Partner</span> and authorized reseller for global
          brands like <span className="font-semibold">Cisco, Dell, Sophos, Fortinet, and Adobe</span>, we deliver authentic,
          secure, and scalable technology services tailored to your business
          needs.
        </p>

        <p>
          Our portfolio includes modern hardware infrastructure, enterprise-grade
          software, and intelligent cloud environments. Whether you’re setting up
          a new data center or migrating to the cloud, Mindware provides the
          expertise and support you can rely on.
        </p>

        <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 mt-10">
          <h4 className="text-xl font-semibold text-blue-700 mb-2 text-center">
            “Mindware – Empowering Digital Transformation Across Industries”
          </h4>
          <p className="text-gray-600 text-center max-w-3xl mx-auto text-sm">
            Our strong technical team, customer-first approach, and commitment to
            excellence make us one of the fastest-growing IT infrastructure and
            cloud solution providers in India.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutMindware;
