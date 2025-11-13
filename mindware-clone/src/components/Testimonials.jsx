import React, { useState, useEffect } from "react";

const Testimonials = () => {
  const testimonials = [
    {
      text: "Switching to Mindware was one of the best business decisions we made. Their team made the transition to cloud software absolutely seamless, and their support is responsive and reliable. Highly recommend Mindware to any growing business.",
      name: "Ankit Sharma",
      role: "CEO, NexaBuild Pvt. Ltd.",
      img: "https://randomuser.me/api/portraits/men/22.jpg",
    },
    {
      text: "The Mindware team truly understands enterprise needs. They helped us deploy Microsoft 365 and manage licensing for our employees with ease. Professional, transparent, and very efficient service.",
      name: "Priya Verma",
      role: "IT Manager, FinEdge Solutions",
      img: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      text: "We were looking for a reliable vendor for Autodesk software, and Mindware handled everything — pricing, setup, and support — flawlessly. Excellent customer care and a team that goes beyond expectations.",
      name: "Rohit Mehta",
      role: "Design Lead, ArchVision Studio",
      img: "https://randomuser.me/api/portraits/men/46.jpg",
    },
    {
      text: "Our organization needed help integrating business email solutions securely. Mindware’s experts guided us step-by-step and handled deployment quickly. Their after-sales service is outstanding.",
      name: "Sonal Agarwal",
      role: "Operations Head, DataPoint Systems",
      img: "https://randomuser.me/api/portraits/women/36.jpg",
    },
    {
      text: "Mindware’s professionalism and quick turnaround made our software license renewal process completely hassle-free. We now rely on them for all our software needs.",
      name: "Aman Gupta",
      role: "Director, Prime Tech Labs",
      img: "https://randomuser.me/api/portraits/men/31.jpg",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // 🔁 Auto-slide logic
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === testimonials.length - 1 ? 0 : prev + 1
      );
    }, 4000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  // Show 3 testimonials at once
  const visible = [
    testimonials[currentIndex],
    testimonials[(currentIndex + 1) % testimonials.length],
    testimonials[(currentIndex + 2) % testimonials.length],
  ];

  return (
    <section className="bg-white py-16">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-2">
          What Clients Say About Mindware
        </h2>
        <p className="text-gray-500 mb-10">
          97% of our clients recommend Mindware solutions — trusted for quality,
          transparency, and innovation.
        </p>

        {/* Testimonial Cards */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 transition-all duration-500">
          {visible.map((t, i) => (
            <div
              key={i}
              className="bg-blue-50 p-6 rounded-2xl max-w-sm text-center flex flex-col items-center justify-between shadow-sm hover:shadow-md transition-all"
            >
              <p className="text-gray-700 text-sm leading-relaxed mb-6">
                {t.text}
              </p>
              <div className="flex flex-col items-center">
                <img
                  src={t.img}
                  alt={t.name}
                  className="w-14 h-14 rounded-full border-2 border-white shadow mb-2"
                />
                <h4 className="font-semibold text-gray-800">{t.name}</h4>
                <p className="text-gray-500 text-sm">{t.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className="flex justify-center mt-8 space-x-2">
          {testimonials.map((_, idx) => (
            <span
              key={idx}
              className={`w-2.5 h-2.5 rounded-full ${
                idx === currentIndex
                  ? "bg-blue-600"
                  : "bg-gray-300 hover:bg-blue-400"
              }`}
            ></span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
