import React, { useState, useRef, useEffect } from "react";

const FeaturedSoftware = () => {
  const [activeTab, setActiveTab] = useState("Business Email");
  const scrollRef = useRef(null);

  // Auto-scroll
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    const scroll = () => {
      if (!scrollContainer) return;
      scrollContainer.scrollLeft += 1;
      if (
        scrollContainer.scrollLeft + scrollContainer.clientWidth >=
        scrollContainer.scrollWidth
      ) {
        scrollContainer.scrollLeft = 0;
      }
    };
    const interval = setInterval(scroll, 25);
    return () => clearInterval(interval);
  }, [activeTab]);

  // --- Expanded Data ---
  const data = {
    "Business Email": [
      {
        brand: "Google",
        title: "Google Workspace Business Plus",
        desc: "5 TB cloud storage per user with enhanced security.",
        price: "₹20,400.00",
        oldPrice: "₹25,000.00",
        discount: "SAVE 18%",
        img: "https://cdn-icons-png.flaticon.com/512/2702/2702602.png",
      },
      {
        brand: "Microsoft",
        title: "Microsoft 365 Business Premium",
        desc: "Complete productivity suite with Office apps and Teams.",
        price: "₹20,000.00",
        oldPrice: "₹20,760.00",
        discount: "SAVE 4%",
        img: "https://cdn-icons-png.flaticon.com/512/732/732221.png",
      },
      {
        brand: "Zoho",
        title: "Zoho Mail Business",
        desc: "Ad-free secure business email for professionals.",
        price: "₹708.00",
        discount: "REQUEST DISCOUNT",
        img: "https://cdn-icons-png.flaticon.com/512/5968/5968381.png",
      },
      {
        brand: "IceWarp",
        title: "IceWarp Cloud Email Suite",
        desc: "Collaborative cloud email and chat in one app.",
        price: "₹2,800.00",
        discount: "SPECIAL DEAL",
        img: "https://cdn-icons-png.flaticon.com/512/1828/1828911.png",
      },
      {
        brand: "ProtonMail",
        title: "ProtonMail Business",
        desc: "Encrypted email for business professionals.",
        price: "₹1,499.00",
        discount: "SAVE 10%",
        img: "https://cdn-icons-png.flaticon.com/512/5968/5968779.png",
      },
      {
        brand: "Tutanota",
        title: "Tutanota Enterprise Mail",
        desc: "Privacy-focused encrypted business mailbox.",
        price: "₹999.00",
        discount: "SAVE 5%",
        img: "https://cdn-icons-png.flaticon.com/512/5612/5612988.png",
      },
      {
        brand: "Bluehost",
        title: "Bluehost Email Suite",
        desc: "Professional business emails with hosting support.",
        price: "₹899.00",
        discount: "SAVE 15%",
        img: "https://cdn-icons-png.flaticon.com/512/5968/5968883.png",
      },
    ],
    "Endpoint Security": [
      {
        brand: "Quick Heal",
        title: "Quick Heal Total Security",
        desc: "Advanced malware protection for enterprises.",
        price: "₹2,999.00",
        oldPrice: "₹3,499.00",
        discount: "SAVE 15%",
        img: "https://cdn.iconscout.com/icon/free/png-512/free-quick-heal-3521506-2945095.png",
      },
      {
        brand: "Kaspersky",
        title: "Kaspersky Business Security",
        desc: "Multi-device protection for endpoints and servers.",
        price: "₹3,200.00",
        discount: "LIMITED DEAL",
        img: "https://cdn-icons-png.flaticon.com/512/5969/5969156.png",
      },
      {
        brand: "McAfee",
        title: "McAfee Endpoint Security",
        desc: "Advanced defense for enterprise systems.",
        price: "₹2,500.00",
        discount: "SAVE 20%",
        img: "https://cdn-icons-png.flaticon.com/512/882/882747.png",
      },
      {
        brand: "Bitdefender",
        title: "Bitdefender GravityZone",
        desc: "Next-gen protection and control for endpoints.",
        price: "₹3,700.00",
        discount: "SAVE 8%",
        img: "https://cdn.iconscout.com/icon/free/png-512/free-bitdefender-3521425-2945049.png",
      },
      {
        brand: "Norton",
        title: "Norton 360 Deluxe",
        desc: "Total protection for all your business devices.",
        price: "₹2,999.00",
        discount: "SAVE 12%",
        img: "https://cdn-icons-png.flaticon.com/512/5969/5969027.png",
      },
      {
        brand: "ESET",
        title: "ESET Endpoint Antivirus",
        desc: "Simple and powerful endpoint protection.",
        price: "₹2,899.00",
        discount: "SAVE 10%",
        img: "https://cdn-icons-png.flaticon.com/512/5969/5969043.png",
      },
      {
        brand: "Avast",
        title: "Avast Business Security",
        desc: "Lightweight and effective malware protection.",
        price: "₹1,999.00",
        discount: "SAVE 25%",
        img: "https://cdn-icons-png.flaticon.com/512/5968/5968943.png",
      },
    ],
  };

  const tabs = Object.keys(data);

  return (
    <section className="bg-white py-10">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold mb-6">
          Featured Software Collections
        </h2>

        {/* Tabs */}
        <div className="flex space-x-4 mb-8 overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-full font-medium whitespace-nowrap ${
                activeTab === tab
                  ? "bg-blue-700 text-white"
                  : "bg-gray-100 hover:bg-gray-200 text-gray-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Slider */}
        <div
          ref={scrollRef}
          className="flex space-x-6 overflow-x-scroll scrollbar-hide scroll-smooth"
        >
          {data[activeTab].map((item, idx) => (
            <div
              key={idx}
              className="min-w-[250px] bg-white shadow hover:shadow-lg transition rounded-2xl overflow-hidden border border-gray-100 flex-shrink-0"
            >
              <div className="p-6 flex flex-col items-center text-center">
                <img
                  src={item.img}
                  alt={item.title}
                  className="h-16 mb-4 object-contain"
                />
                <h3 className="text-sm font-semibold text-gray-800 mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-500 mb-3">{item.desc}</p>
                {item.oldPrice && (
                  <div className="text-gray-400 text-sm line-through">
                    {item.oldPrice}
                  </div>
                )}
                <div className="text-lg font-bold text-black">
                  {item.price}
                </div>
              </div>
              <div className="bg-green-600 text-white text-xs font-medium text-center py-2">
                {item.discount}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedSoftware;
