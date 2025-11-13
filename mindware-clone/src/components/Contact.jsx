import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-blue-800 via-blue-700 to-blue-900 text-white pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-10">
          <div>
            <h3 className="text-lg uppercase tracking-widest text-blue-200">
              Buy Software Online, or Get in Touch.
            </h3>
            <h1 className="text-3xl font-bold mt-1">
              Empowering Companies to Digitally Transform.
            </h1>
          </div>
          <button className="mt-6 md:mt-0 bg-white text-blue-800 font-semibold py-2 px-6 rounded-md shadow hover:bg-blue-100 transition-all">
            CONTACT US
          </button>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 text-sm">
          {/* Microsoft */}
          <div>
            <h4 className="font-bold mb-3 flex items-center gap-1">
              <img
                src="https://cdn-icons-png.flaticon.com/512/732/732221.png"
                alt="Microsoft"
                className="w-5 h-5"
              />
              MICROSOFT
            </h4>
            <ul className="space-y-1 text-blue-100">
              <li>Microsoft 365</li>
              <li>Office 365 Enterprise</li>
              <li>Windows 11 Pro</li>
              <li>Microsoft Teams</li>
              <li>SQL Server</li>
              <li>Dynamics 365</li>
              <li>Power BI Pro</li>
              <li>Microsoft Defender</li>
              <li>Intune</li>
              <li>Visual Studio</li>
            </ul>
          </div>

          {/* Adobe */}
          <div>
            <h4 className="font-bold mb-3 flex items-center gap-1">
              <img
                src="https://cdn-icons-png.flaticon.com/512/5968/5968520.png"
                alt="Adobe"
                className="w-5 h-5"
              />
              ADOBE
            </h4>
            <ul className="space-y-1 text-blue-100">
              <li>Creative Cloud for Teams</li>
              <li>Photoshop for Teams</li>
              <li>Illustrator for Teams</li>
              <li>After Effects for Teams</li>
              <li>Premiere Pro</li>
              <li>Acrobat DC Pro</li>
              <li>Substance 3D</li>
              <li>Lightroom</li>
            </ul>
          </div>

          {/* Autodesk */}
          <div>
            <h4 className="font-bold mb-3 flex items-center gap-1">
              <img
                src="https://cdn-icons-png.flaticon.com/512/5968/5968703.png"
                alt="Autodesk"
                className="w-5 h-5"
              />
              AUTODESK
            </h4>
            <ul className="space-y-1 text-blue-100">
              <li>Autocad 2025</li>
              <li>Autocad LT</li>
              <li>3DS MAX</li>
              <li>Revit</li>
              <li>Maya</li>
              <li>Arnold</li>
              <li>AEC Collection</li>
              <li>PDM Collection</li>
            </ul>
          </div>

          {/* Cloud */}
          <div>
            <h4 className="font-bold mb-3 flex items-center gap-1">
              <img
                src="https://cdn-icons-png.flaticon.com/512/4144/4144455.png"
                alt="Cloud"
                className="w-5 h-5"
              />
              CLOUD COMPUTING
            </h4>
            <ul className="space-y-1 text-blue-100">
              <li>Cloud Storage</li>
              <li>Google Workspace</li>
              <li>Azure Cloud</li>
              <li>AWS Cloud</li>
              <li>Tally on Cloud</li>
              <li>Cloud Hosting</li>
              <li>Backup Solutions</li>
            </ul>
          </div>

          {/* Security */}
          <div>
            <h4 className="font-bold mb-3 flex items-center gap-1">
              <img
                src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
                alt="Security"
                className="w-5 h-5"
              />
              SECURITY SOLUTIONS
            </h4>
            <ul className="space-y-1 text-blue-100">
              <li>Business Antivirus</li>
              <li>Email Security</li>
              <li>Endpoint Protection</li>
              <li>Network Security</li>
              <li>Firewall Setup</li>
              <li>Data Loss Prevention</li>
              <li>Backup & Recovery</li>
            </ul>
          </div>
        </div>

        {/* About & Company Info */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-blue-500 pt-10">
          {/* About Mindware */}
          <div>
            <h3 className="font-bold text-lg mb-3">About Mindware®</h3>
            <p className="text-blue-100 text-sm leading-relaxed">
              Mindware® is a leading provider of end-to-end business software,
              hardware, and cloud technology solutions. We enable startups and
              enterprises to achieve digital transformation with
              technology-driven services. We also help you buy business software
              online so your company can modernize workplaces and migrate
              workloads to the cloud while optimizing assets and licensing in
              parallel.
            </p>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-bold text-lg mb-3">Company</h3>
            <ul className="space-y-1 text-blue-100 text-sm">
              <li>About Us</li>
              <li>Careers</li>
              <li>Clients</li>
              <li>Blog</li>
              <li>List your Software</li>
              <li>Policies</li>
              <li>Contact</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-3">Contact</h3>
            <p className="text-blue-100 text-sm mb-2">
              +91 979797-0004 <br />
              sales@mindware.com <br />
              304, Vipul Business Park, Sohna Rd, Sector 48, Gurugram, Haryana,
              India 122001
            </p>

            {/* Social Icons */}
            <div className="flex gap-3 mt-3">
              <FaFacebookF className="hover:text-blue-400 cursor-pointer" />
              <FaTwitter className="hover:text-blue-400 cursor-pointer" />
              <FaInstagram className="hover:text-blue-400 cursor-pointer" />
              <FaLinkedinIn className="hover:text-blue-400 cursor-pointer" />
              <FaYoutube className="hover:text-blue-400 cursor-pointer" />
              <FaWhatsapp className="hover:text-blue-400 cursor-pointer" />
            </div>

            {/* Subscribe */}
            <div className="mt-5">
              <h3 className="font-semibold mb-2 text-sm">
                Receive Offers & News
              </h3>
              <div className="flex items-center bg-white rounded overflow-hidden w-full max-w-sm">
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-3 py-2 text-black outline-none"
                />
                <button className="bg-blue-600 text-white px-4 py-2 font-semibold hover:bg-blue-500 transition-all">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="mt-10 text-center text-blue-200 text-sm border-t border-blue-600 pt-4">
          © {new Date().getFullYear()} Mindware Technologies Pvt. Ltd. | All
          Rights Reserved | DMCA Protection Enabled
        </div>
      </div>
    </footer>
  );
};

export default Footer;
