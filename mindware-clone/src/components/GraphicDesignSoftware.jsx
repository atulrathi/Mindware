import React, { useEffect, useRef } from "react";

const GraphicDesignSoftware = () => {
  const scrollRef = useRef(null);

  // 🔁 Auto-scroll logic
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
  }, []);

  // 🎨 Expanded design tools list with working images
  const designTools = [
    {
      brand: "Autodesk",
      name: "AutoCAD LT",
      img: "https://cdn.iconscout.com/icon/free/png-512/free-autocad-3521448-2945071.png",
      desc: "2D drafting and design software for professionals.",
    },
    {
      brand: "Autodesk",
      name: "Autodesk 3DS MAX",
      img: "https://cdn.iconscout.com/icon/free/png-512/free-autodesk-3521449-2945072.png",
      desc: "Powerful 3D modeling and rendering tool for designers.",
    },
    {
      brand: "Autodesk",
      name: "Fusion 360",
      img: "https://tse3.mm.bing.net/th/id/OIP.XpCx9lMKGnNBEb4s72Xf0QHaD4?pid=Api&P=0&h=180",
      desc: "All-in-one 3D CAD, CAM, and manufacturing platform.",
    },
    {
      brand: "SketchUp",
      name: "SketchUp Pro 2025",
      img: "https://cdn.iconscout.com/icon/free/png-512/free-sketchup-3521613-2945210.png",
      desc: "3D modeling software for architecture and design.",
    },
    {
      brand: "Lumion",
      name: "Lumion Pro",
      img: "https://tse4.mm.bing.net/th/id/OIP.utd9kk56GvGtOLHd7vy0twAAAA?pid=Api&P=0&h=180",
      desc: "Render beautiful architectural designs easily.",
    },
    {
      brand: "Blender",
      name: "Blender 3D",
      img: "https://cdn.iconscout.com/icon/free/png-512/free-blender-3521451-2945073.png",
      desc: "Free & open-source 3D creation suite for professionals.",
    },
    {
      brand: "Adobe",
      name: "Adobe Photoshop",
      img: "https://cdn-icons-png.flaticon.com/512/888/888846.png",
      desc: "Industry-leading photo editing and compositing software.",
    },
    {
      brand: "Adobe",
      name: "Adobe Illustrator",
      img: "https://cdn-icons-png.flaticon.com/512/888/888879.png",
      desc: "Create logos, icons, drawings, typography, and illustrations.",
    },
    {
      brand: "Corel",
      name: "CorelDRAW Graphics Suite",
      img: "https://cdn.iconscout.com/icon/free/png-512/free-coreldraw-3521463-2945085.png",
      desc: "All-in-one professional graphic design and vector illustration suite.",
    },
    {
      brand: "Figma",
      name: "Figma Professional",
      img: "https://cdn.iconscout.com/icon/free/png-512/free-figma-2296069-1912008.png",
      desc: "Collaborative design tool for UI/UX teams and developers.",
    },
    {
      brand: "Affinity",
      name: "Affinity Designer",
      img: "https://cdn.iconscout.com/icon/free/png-512/free-affinity-designer-3521427-2945051.png",
      desc: "Vector graphics editor for creating illustrations and branding.",
    },
    {
      brand: "Maxon",
      name: "Cinema 4D",
      img: "https://cdn.iconscout.com/icon/free/png-512/free-cinema4d-283830.png",
      desc: "Professional 3D modeling, animation, and rendering software.",
    },
  ];

  return (
    <section className="bg-white py-12">
      {/* 💻 Banner Section */}
      <div className="max-w-7xl mx-auto mb-10 px-4">
        <div className="relative bg-blue-50 rounded-xl flex flex-col md:flex-row items-center justify-between overflow-hidden">
          <img
            src="http://purepng.com/public/uploads/large/purepng.com-laptop-notebooklaptopsnotebooknotebook-computerclamshell-1701528354774hnzsp.png"
            alt="Laptop"
            className="w-72 object-contain ml-4 mt-4 md:mt-0"
          />
          <div className="text-center md:text-left p-6">
            <h2 className="text-2xl font-bold text-gray-800">
              Business Notebook
            </h2>
            <p className="text-gray-600 mt-2">
              Shop the best business laptops & 2-in-1s at Wroffy. High-performing
              laptops for professionals.
            </p>
            <button className="mt-4 bg-blue-700 hover:bg-blue-800 text-white px-6 py-2 rounded-md">
              SHOP NOW
            </button>
          </div>
          <img
            src="https://purepng.com/public/uploads/large/purepng.com-laptopelectronicslaptopcomputer-9415246764507pgyc.png"
            alt="Laptop 2"
            className="w-72 object-contain mr-4 mt-4 md:mt-0"
          />
        </div>
      </div>

      {/* 🎨 Design Software Slider */}
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-xl md:text-2xl font-bold mb-6">
          Software for Graphic Designing
        </h2>

        <div
          ref={scrollRef}
          className="flex space-x-6 overflow-x-scroll scrollbar-hide scroll-smooth"
        >
          {designTools.map((tool, i) => (
            <div
              key={i}
              className="min-w-[250px] bg-white border border-gray-200 shadow-sm rounded-2xl p-6 hover:shadow-md transition-all flex-shrink-0"
            >
              <div className="flex justify-center mb-4">
                <img
                  src={tool.img}
                  alt={tool.name}
                  className="h-16 object-contain"
                />
              </div>
              <div className="text-xs uppercase text-gray-400 font-semibold mb-1">
                {tool.brand}
              </div>
              <h3 className="font-semibold text-gray-800 text-base mb-2">
                {tool.name}
              </h3>
              <p className="text-sm text-gray-500">{tool.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GraphicDesignSoftware;
