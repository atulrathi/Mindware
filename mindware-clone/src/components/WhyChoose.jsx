import React from "react";

const BrandsAndProducts = () => {
  const brands = [
    "ABBYY", "Acronis", "Adobe", "Amazon", "Autodesk", "BenQ", "Bitdefender",
    "Brother", "Cisco", "Corel", "Dell", "Dropbox", "Epson", "ESET", "Fortinet",
    "Google", "HP", "HPE", "Intel", "Kaspersky", "Lenovo", "LG", "McAfee",
    "Microsoft", "Netgear", "Oracle", "Polycom", "QNAP", "Quickheal", "Samsung",
    "SAP", "Seagate", "Sophos", "SonicWall", "Symantec", "Tally", "TrendMicro",
    "Veeam", "VMware", "Western Digital", "Xerox", "Zoho",
  ];

  const sections = [
    {
      title: "Microsoft Products & Solutions",
      items: [
        "Microsoft 365 Business Basic",
        "Microsoft 365 Business Standard",
        "Microsoft 365 Business Premium",
        "Office 2024",
        "Windows 11 Pro",
        "Dynamics 365 CRM",
        "Microsoft Azure",
        "Microsoft Defender",
        "SQL Server",
        "Power BI",
      ],
    },
    {
      title: "Top Selling Firewalls",
      items: [
        "Sophos XG Firewall",
        "Fortinet FortiGate",
        "Cisco ASA NGFW",
        "SonicWall NSA",
        "WatchGuard Firewall",
        "Seqrite Firewall",
        "CheckPoint Firewall",
      ],
    },
    {
      title: "Business Antivirus & Endpoint Security",
      items: [
        "Bitdefender GravityZone",
        "Sophos Endpoint Security",
        "McAfee Endpoint Protection",
        "Symantec Endpoint",
        "Trend Micro Business Security",
      ],
    },
    {
      title: "Cloud Storage & Backup Solutions",
      items: [
        "Dropbox for Business",
        "OneDrive for Business",
        "Google Drive Enterprise",
        "Azure Cloud Backup",
        "Amazon Cloud Storage",
        "Veeam Backup Essentials",
        "Acronis Cloud Backup",
      ],
    },
    {
      title: "Top Selling Business Software",
      items: [
        "Adobe Creative Cloud for Teams",
        "Google Workspace",
        "Zoho Workplace",
        "CorelDraw Graphics Suite",
        "Autodesk AutoCAD Licensing",
        "Oracle Solutions",
        "Office 365 Business Mail",
      ],
    },
    {
      title: "Hardware & Devices",
      items: [
        "Surface Pro 9",
        "HP EliteBook Series",
        "Dell PowerEdge Servers",
        "Lenovo ThinkPad Business Laptops",
        "Synology NAS Storage",
        "APC UPS Power Solutions",
        "Polycom Conference Phones",
      ],
    },
  ];

  return (
    <section className="bg-gray-50 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Trusted by Global Brands & Leading Enterprises
          </h2>
          <p className="text-gray-600 mt-4 max-w-3xl mx-auto text-lg">
            Mindware® collaborates with world-class technology brands to deliver
            powerful, secure, and scalable business solutions.
          </p>
        </div>

        {/* Brand Logos / Names */}
        <div className="bg-white shadow-sm rounded-xl p-6 mb-20">
          <h3 className="text-2xl font-semibold text-blue-700 mb-4 border-b pb-2">
            All Brands
          </h3>
          <div className="flex flex-wrap justify-center gap-2 text-sm text-gray-700">
            {brands.map((brand, i) => (
              <span
                key={i}
                className="px-3 py-1 border border-gray-200 bg-gray-100 hover:bg-blue-50 hover:text-blue-700 rounded-md transition-all duration-200"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>

        {/* Product & Service Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {sections.map((sec, index) => (
            <div
              key={index}
              className="bg-white shadow-sm rounded-xl p-6 hover:shadow-md transition-all duration-300 border border-gray-100"
            >
              <h3 className="text-xl font-semibold text-blue-700 mb-3 border-b pb-2">
                {sec.title}
              </h3>
              <ul className="space-y-1 text-gray-600 text-sm">
                {sec.items.map((item, i) => (
                  <li key={i} className="hover:text-blue-600 transition-all">
                    • {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Text */}
        <div className="text-center mt-20 text-gray-500 text-sm border-t pt-6 border-gray-200">
          © {new Date().getFullYear()} Mindware Technologies Pvt. Ltd. | Authorized
          Partner for Microsoft, Adobe, Cisco, HP, Lenovo, and other global IT brands.
        </div>
      </div>
    </section>
  );
};

export default BrandsAndProducts;
