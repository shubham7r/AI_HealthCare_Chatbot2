import React from "react";

const AboutUs = () => {
  return (
    <section className="w-full bg-white px-6 md:px-20 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Content */}
        <div className="lg:col-span-7 space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
            <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-transparent bg-clip-text">
              Bridging Communication Gaps with Smart AI Technology
            </span>
          </h1>

          <p className="text-gray-700 text-lg leading-relaxed">
            Leverage advanced AI technologies to provide intelligent,
            personalized healthcare assistance to patients. Our AI Healthcare
            Chatbot streamlines medical queries, symptom analysis, and health
            guidance, improving patient engagement while reducing response time
            and operational overhead. Deliver accurate, timely, and empathetic
            interactions, optimize healthcare workflows, and enhance overall
            patient satisfaction across every touchpoint.
          </p>

          <div className="flex gap-4">
            <button className="px-6 py-2 bg-purple-600 text-white font-semibold rounded-full shadow-md transition duration-300 hover:bg-purple-700 hover:scale-105 cursor-pointer">
              Learn More
            </button>
            <button className="px-6 py-2 border border-purple-600 text-purple-600 font-semibold rounded-full transition duration-300 hover:bg-purple-100 hover:scale-105 cursor-pointer">
              Contact Us
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="lg:col-span-5">
          <img
            src="https://exotel.com/wp-content/uploads/2024/01/about-us-image--scaled.jpg"
            alt="About Us"
            className="rounded-2xl w-full h-auto object-cover shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer"
          />
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
