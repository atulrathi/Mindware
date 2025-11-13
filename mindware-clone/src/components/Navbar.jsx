import React, { useState } from "react";

const Navbar = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const handleEnter = (menu) => setActiveMenu(menu);
  const handleLeave = () => setActiveMenu(null);

  // --------------- MENU DATA ----------------
  const menus = {
    microsoft: [
      {
        title: "Microsoft 365 for Business",
        desc: "Word, Excel, PowerPoint, Teams, and more — all in one suite.",
        img: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
      },
      {
        title: "Windows 11 Pro",
        desc: "Advanced OS with productivity and security for enterprises.",
        img: "https://upload.wikimedia.org/wikipedia/commons/0/0b/Windows_logo_-_2021.svg",
      },
      {
        title: "Microsoft Teams",
        desc: "Chat, call, meet, and collaborate securely.",
        img: "https://upload.wikimedia.org/wikipedia/commons/9/9b/Microsoft_Office_Teams_%282018–present%29.svg",
      },
      {
        title: "Microsoft Azure",
        desc: "Comprehensive cloud computing and hosting solutions.",
        img: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Microsoft_Azure.svg",
      },
      {
        title: "Exchange Online",
        desc: "Professional business email with security and control.",
        img: "https://upload.wikimedia.org/wikipedia/commons/9/9d/Microsoft_Exchange_2019_icon.svg",
      },
      {
        title: "OneDrive for Business",
        desc: "Secure cloud storage for teams and enterprises.",
        img: "https://upload.wikimedia.org/wikipedia/commons/2/25/OneDrive_icon.svg",
      },
      {
        title: "Power BI",
        desc: "Data visualization & business intelligence tool.",
        img: "https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg",
      },
      {
        title: "Microsoft Defender",
        desc: "Protect devices and cloud with intelligent security.",
        img: "https://upload.wikimedia.org/wikipedia/commons/5/5a/Microsoft_Defender_logo.svg",
      },
    ],

    adobe: [
      {
        title: "Creative Cloud All Apps",
        desc: "Access 20+ creative desktop and mobile apps.",
        img: "https://seeklogo.com/images/A/adobe-creative-cloud-logo-A2D7A3072E-seeklogo.com.png",
      },
      {
        title: "Photoshop",
        desc: "Edit and create beautiful graphics & photos.",
        img: "https://upload.wikimedia.org/wikipedia/commons/a/af/Adobe_Photoshop_CC_icon.svg",
      },
      {
        title: "Illustrator",
        desc: "Design stunning vector artwork, logos, and icons.",
        img: "https://upload.wikimedia.org/wikipedia/commons/f/fb/Adobe_Illustrator_CC_icon.svg",
      },
      {
        title: "Premiere Pro",
        desc: "Video editing for film, TV, and web creators.",
        img: "https://upload.wikimedia.org/wikipedia/commons/f/fb/Adobe_Premiere_Pro_CC_icon.svg",
      },
      {
        title: "After Effects",
        desc: "Visual effects and motion graphics software.",
        img: "https://upload.wikimedia.org/wikipedia/commons/d/db/Adobe_After_Effects_CC_icon.svg",
      },
      {
        title: "InDesign",
        desc: "Page design software for publishing & brochures.",
        img: "https://upload.wikimedia.org/wikipedia/commons/4/48/Adobe_InDesign_CC_icon.svg",
      },
      {
        title: "Acrobat Pro",
        desc: "Create, edit, and e-sign PDF documents easily.",
        img: "https://upload.wikimedia.org/wikipedia/commons/1/10/Adobe_Acrobat_Reader_icon_%282020%29.svg",
      },
      {
        title: "Adobe Stock",
        desc: "Access millions of royalty-free images & videos.",
        img: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Adobe_Stock_CC_icon.svg",
      },
    ],

    autodesk: [
      {
        title: "AutoCAD",
        desc: "2D/3D CAD software for architecture & engineering.",
        img: "https://upload.wikimedia.org/wikipedia/commons/9/9f/AutoCAD_logo_2022.svg",
      },
      {
        title: "Revit",
        desc: "Building information modeling (BIM) software.",
        img: "https://upload.wikimedia.org/wikipedia/commons/3/34/Revit_2022_Logo.svg",
      },
      {
        title: "Fusion 360",
        desc: "Cloud CAD, CAM, and CAE for design & manufacturing.",
        img: "https://upload.wikimedia.org/wikipedia/commons/2/2d/Autodesk_Fusion_360_logo.svg",
      },
      {
        title: "3ds Max",
        desc: "3D modeling, animation, and rendering for design.",
        img: "https://upload.wikimedia.org/wikipedia/commons/d/df/3ds_Max_2022_logo.svg",
      },
      {
        title: "Maya",
        desc: "3D animation, modeling & simulation software.",
        img: "https://upload.wikimedia.org/wikipedia/commons/0/0c/Autodesk_Maya_2020_Logo.svg",
      },
      {
        title: "Inventor",
        desc: "Mechanical design and 3D CAD software.",
        img: "https://upload.wikimedia.org/wikipedia/commons/0/0a/Autodesk_Inventor_2020_logo.svg",
      },
      {
        title: "Civil 3D",
        desc: "Infrastructure design for civil engineering.",
        img: "https://upload.wikimedia.org/wikipedia/commons/a/a8/Autodesk_Civil_3D_2022_logo.svg",
      },
    ],

    cloud: [
      {
        title: "Microsoft Azure",
        desc: "Build and scale with cloud computing services.",
        img: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Microsoft_Azure.svg",
      },
      {
        title: "AWS Cloud",
        desc: "Amazon Web Services for hosting and scaling.",
        img: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
      },
      {
        title: "Google Cloud",
        desc: "Infrastructure and AI solutions for business.",
        img: "https://upload.wikimedia.org/wikipedia/commons/5/51/Google_Cloud_logo.svg",
      },
      {
        title: "VMware",
        desc: "Virtualization and multi-cloud infrastructure.",
        img: "https://upload.wikimedia.org/wikipedia/commons/9/9a/VMware_logo.svg",
      },
      {
        title: "Oracle Cloud",
        desc: "Enterprise cloud platform for modern business.",
        img: "https://upload.wikimedia.org/wikipedia/commons/6/6a/Oracle_logo.svg",
      },
    ],

    digital: [
      {
        title: "SEO Optimization",
        desc: "Rank your website higher with optimized content.",
        img: "https://cdn-icons-png.flaticon.com/512/1006/1006771.png",
      },
      {
        title: "Social Media Marketing",
        desc: "Grow your business with targeted social ads.",
        img: "https://cdn-icons-png.flaticon.com/512/9068/9068649.png",
      },
      {
        title: "Google Ads",
        desc: "Run PPC campaigns and get real-time analytics.",
        img: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_Ads_logo.svg",
      },
      {
        title: "Email Marketing",
        desc: "Engage customers through powerful email campaigns.",
        img: "https://cdn-icons-png.flaticon.com/512/893/893292.png",
      },
      {
        title: "Content Writing",
        desc: "Create SEO-rich, high-converting website content.",
        img: "https://cdn-icons-png.flaticon.com/512/875/875646.png",
      },
    ],
  };

  // --------------- UI ----------------
  return (
    <header onMouseLeave={handleLeave}>
      {/* top bar */}
      <div className="bg-blue-900 text-white text-sm">
        <div className="max-w-7xl mx-auto flex justify-between px-4 py-2">
          <div className="flex space-x-4">
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Clients</a>
            <a href="#">Contact Us</a>
          </div>
          <div className="flex space-x-4">
            <span>📧 info@mindwareinfotech.com</span>
            <span>📞 +91 9717122688</span>
          </div>
        </div>
      </div>

      {/* main navbar */}
      <div className="bg-white shadow sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-3">
          <div className="flex items-center space-x-3">
            <img
              src="https://cdn-icons-png.flaticon.com/512/906/906343.png"
              alt="logo"
              className="w-10"
            />
            <h1 className="font-bold text-xl text-blue-700">
              Mindware Infotech
            </h1>
          </div>

          <div className="flex items-center bg-gray-100 rounded-md w-72 px-3 py-2">
            <input
              type="text"
              placeholder="Search products..."
              className="bg-transparent outline-none w-full text-sm"
            />
            <span>🔍</span>
          </div>

          <div className="flex items-center space-x-6 text-gray-600 text-xl">
            <span className="cursor-pointer hover:text-blue-700">👤</span>
            <span className="cursor-pointer hover:text-blue-700">🛒</span>
          </div>
        </div>

        {/* categories */}
        <nav className="border-t border-gray-200 bg-gray-50 relative">
          <div className="max-w-7xl mx-auto flex justify-center space-x-6 py-2 text-sm font-medium text-gray-700">
            {[
              ["microsoft", "Microsoft"],
              ["adobe", "Adobe"],
              ["autodesk", "Autodesk"],
              ["cloud", "Cloud"],
              ["digital", "Digital Marketing 🔥"],
            ].map(([key, label]) => (
              <div
                key={key}
                onMouseEnter={() => handleEnter(key)}
                className={`cursor-pointer ${
                  activeMenu === key
                    ? "text-blue-700 font-semibold"
                    : "hover:text-blue-700"
                }`}
              >
                {label}
              </div>
            ))}
          </div>

          {/* dropdown */}
          {activeMenu && (
            <div className="absolute left-0 right-0 bg-white shadow-xl border-t border-gray-200">
              <div className="max-w-7xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 p-8">
                {menus[activeMenu].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-3 hover:bg-gray-50 p-3 rounded transition"
                  >
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-9 h-9 object-contain"
                    />
                    <div>
                      <h4 className="font-medium text-gray-800 text-sm">
                        {item.title}
                      </h4>
                      <p className="text-xs text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-center pb-5">
                <button className="bg-blue-700 text-white px-6 py-2 rounded-md hover:bg-blue-800">
                  Explore All {activeMenu.charAt(0).toUpperCase() + activeMenu.slice(1)} Products
                </button>
              </div>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
