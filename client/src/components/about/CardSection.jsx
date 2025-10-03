import React from "react";

const features = [
  {
    title: "Instant Symptom Analysis",
    image: "https://img.icons8.com/color/96/stethoscope.png",
    description:
      "Get real-time insights on symptoms using AI-powered analysis, helping patients understand their health conditions instantly.",
  },
  {
    title: "24/7 Patient Assistance",
    image: "https://img.icons8.com/color/96/clock.png",
    description:
      "Our AI chatbot provides round-the-clock assistance, answering queries and guiding patients whenever they need support.",
  },
  {
    title: "Personalized Health Guidance",
    image: "https://img.icons8.com/color/96/heart-health.png",
    description:
      "Receive tailored recommendations and reminders based on patient history, preferences, and health trends.",
  },
  {
    title: "Seamless Appointment Scheduling",
    image: "https://img.icons8.com/color/96/calendar--v1.png", // working calendar icon
    description:
      "Schedule consultations with doctors effortlessly through the chatbot, reducing wait times and improving workflow efficiency.",
  },
  {
    title: "Medical Records Management",
    image: "https://img.icons8.com/color/96/folder-invoices.png", // working folder icon
    description:
      "Securely store and retrieve patient medical records, making health data management easier and safer.",
  },
  {
    title: "Enhanced Patient Engagement",
    image: "https://img.icons8.com/color/96/user-group-man-man.png", // new working group icon
    description:
      "Boost patient satisfaction and engagement with personalized, empathetic, and accurate responses from the AI chatbot.",
  },
];

const AboutValuesSection = () => {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
          Why{" "}
          <span className="bg-gradient-to-r from-purple-600 to-indigo-600 text-transparent bg-clip-text">
            AI Healthcare Chatbot
          </span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          Discover the core features and benefits of our AI-powered Healthcare
          Chatbot that revolutionizes patient care and healthcare operations.
        </p>
      </div>

      {/* Cards */}
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16 max-w-7xl mx-auto">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 flex flex-col h-full
                       transition-transform duration-500 ease-in-out transform hover:scale-105 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
          >
            <div className="flex items-center mb-6">
              <img
                src={feature.image}
                alt={feature.title}
                className="w-16 h-16 mr-4 transition-transform duration-500 ease-in-out hover:rotate-12"
              />
              <h3 className="text-xl font-bold text-gray-900">
                {feature.title}
              </h3>
            </div>
            <p className="text-gray-700 text-sm leading-relaxed flex-1">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AboutValuesSection;
