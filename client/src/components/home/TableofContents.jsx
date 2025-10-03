import React, { useState } from "react";

const TableOfContents = () => {
  const sections = [
    {
      title: "How Does Chatbot Improve Customer Support?",
      content: `Our chatbot isn't just a digital assistant — it's a virtual healthcare concierge:

• Faster Query Resolution – Cuts waiting times by instantly answering FAQs and symptom-related questions.
• Omnichannel Support – Works seamlessly across websites, mobile apps, and messaging platforms.
• Reduced Workload for Staff – Allows healthcare professionals to focus on critical cases while routine queries are automated.
• Improved Patient Satisfaction – A quick, accurate, and empathetic response builds trust and loyalty.
• Data-Driven Insights – Analyzes patient interactions to help improve services and identify emerging needs.

Result: Better healthcare experiences, happier patients, and more efficient hospital operations.`,
      icon: "🚀",
    },
    {
      title: "What are the Use Cases of Chatbot?",
      content: `Our healthcare chatbot serves multiple critical functions:

• Symptom Checker – Helps patients assess symptoms and determine urgency level
• Appointment Scheduling – Books, reschedules, and manages doctor appointments
• Medication Reminders – Sends timely alerts for medication intake
• Health Education – Provides reliable information about conditions and treatments
• Post-Discharge Follow-up – Checks on patient recovery and medication adherence
• Emergency Triage – Directs patients to appropriate care based on symptom severity
• Insurance Queries – Answers questions about coverage and claims

Transform patient engagement with intelligent automation.`,
      icon: "💡",
    },
    {
      title: "What are the Challenges, and How Can They be Mitigated?",
      content: `While implementing healthcare chatbots, we address these challenges effectively:

🔒 Data Security & Privacy
• Challenge: Protecting sensitive patient health information
• Solution: HIPAA-compliant encryption and secure data handling protocols

🤖 Maintaining Medical Accuracy
• Challenge: Ensuring responses are medically accurate and safe
• Solution: Integration with verified medical databases and clinician oversight

🧠 Understanding Complex Medical Queries
• Challenge: Interpreting nuanced symptoms and medical terminology
• Solution: Advanced NLP trained on medical literature and continuous learning

👥 Patient Trust & Adoption
• Challenge: Building trust in AI-driven medical advice
• Solution: Clear communication about AI limitations and human escalation paths

⚡ Integration with Existing Systems
• Challenge: Connecting with EHRs and hospital management systems
• Solution: Flexible APIs and custom integration solutions`,
      icon: "🛡",
    },
    {
      title: "How to Get Started with Healthcare Chatbot?",
      content: `Follow this structured approach to implement your healthcare chatbot:

1. Assessment & Planning
   • Identify key use cases and patient journey touchpoints
   • Define success metrics and ROI expectations
   • Establish compliance and security requirements

2. Platform Selection & Design
   • Choose between custom development or established platforms
   • Design conversational flows for common healthcare scenarios
   • Create empathetic and medically accurate response templates

3. Development & Integration
   • Integrate with existing hospital systems (EHR, scheduling)
   • Implement natural language processing capabilities
   • Set up security protocols and data protection measures

4. Testing & Training
   • Conduct rigorous testing with medical professionals
   • Train the AI model with healthcare-specific data
   • Validate responses for accuracy and safety

5. Launch & Optimization
   • Start with pilot program and gather feedback
   • Monitor performance metrics continuously
   • Iterate based on patient and staff feedback`,
      icon: "📋",
    },
    {
      title: "How Can Exotel Transform Your Healthcare Business?",
      content: `Exotel's healthcare communication platform enhances patient care through:

📞 Unified Communication Platform
• Seamless integration of voice, SMS, and chatbot services
• Automated appointment reminders and follow-ups
• Multi-language support for diverse patient populations

📊 Advanced Analytics & Insights
• Real-time monitoring of patient interactions
• Predictive analytics for service demand forecasting
• Performance metrics to optimize healthcare delivery

🔐 Enterprise-Grade Security
• HIPAA and GDPR compliant solutions
• End-to-end encryption for all patient communications
• Secure data storage and access controls

🔄 Scalable Infrastructure
• Handles high volumes of patient inquiries simultaneously
• Cloud-based platform with 99.9% uptime guarantee
• Flexible pricing models suitable for healthcare organizations

💼 Proven Healthcare Expertise
• Successful implementations across hospitals and clinics
• Dedicated healthcare implementation team
• Continuous platform improvements based on medical feedback`,
      icon: "🌟",
    },
  ];

  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <div className="w-full bg-gradient-to-br from-gray-50 to-blue-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Healthcare Chatbot Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover how our AI-powered chatbot transforms patient care,
            streamlines operations, and enhances healthcare delivery
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Table of Contents - Fixed sticky positioning for smaller screens */}
          <div className="lg:col-span-1">
            {/* Added lg:sticky and lg:top-24 to ensure it only sticks on large screens */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200 lg:sticky lg:top-24">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-2 h-8 bg-blue-600 rounded-full"></div>
                <h3 className="font-bold text-xl text-gray-900">
                  Quick Navigation
                </h3>
              </div>
              <ul className="space-y-3">
                {sections.map((section, index) => (
                  <li key={index}>
                    <button
                      onClick={() => setSelectedIndex(index)}
                      className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 flex items-start gap-3 group cursor-pointer ${
                        index === selectedIndex
                          ? "bg-blue-50 border-2 border-blue-200 shadow-sm"
                          : "hover:bg-gray-50 border-2 border-transparent"
                      }`}
                    >
                      {/* FIXED ERROR HERE: Used template literal backticks */}
                      <span
                        className={`text-lg ${
                          index === selectedIndex
                            ? "text-blue-600"
                            : "text-gray-400 group-hover:text-blue-500"
                        }`}
                      >
                        {section.icon}
                      </span>
                      <span
                        className={`font-medium text-sm leading-tight cursor-pointer ${
                          index === selectedIndex
                            ? "text-blue-900"
                            : "text-gray-700 group-hover:text-gray-900"
                        }`}
                      >
                        {section.title}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Content Area - Fixed content display */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
              <div className="flex items-center gap-4 mb-6">
                <span className="text-2xl">{sections[selectedIndex].icon}</span>
                <h2 className="text-2xl font-bold text-gray-900 cursor-default">
                  {sections[selectedIndex].title}
                </h2>
              </div>

              {/* Removed the unnecessary <pre> tag and used a simple <div>
                  The content already contains line breaks/formatting, and the <pre> tag
                  was making the text look monospaced. Replaced it with a div and
                  applied the whitespace-pre-wrap style directly for formatting. */}
              <div className="prose prose-lg max-w-none">
                <div className="whitespace-pre-wrap font-sans text-gray-700 leading-relaxed text-base cursor-default">
                  {sections[selectedIndex].content}
                </div>
              </div>

              {/* Progress Indicator */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span className="cursor-default">
                    {selectedIndex + 1} of {sections.length}
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        setSelectedIndex(Math.max(0, selectedIndex - 1))
                      }
                      disabled={selectedIndex === 0}
                      className="px-4 py-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                      Previous
                    </button>
                    <button
                      onClick={() =>
                        setSelectedIndex(
                          Math.min(sections.length - 1, selectedIndex + 1)
                        )
                      }
                      disabled={selectedIndex === sections.length - 1}
                      className="px-4 py-2 rounded-lg bg-blue-600 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors cursor-pointer"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Resources */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-blue-50 rounded-xl p-4 border border-blue-200 cursor-pointer hover:bg-blue-100 transition-colors duration-200">
                <h4 className="font-semibold text-blue-900 mb-2">
                  Need Custom Solution?
                </h4>
                <p className="text-blue-700 text-sm">
                  Contact our healthcare specialists for tailored
                  implementations
                </p>
              </div>
              <div className="bg-green-50 rounded-xl p-4 border border-green-200 cursor-pointer hover:bg-green-100 transition-colors duration-200">
                <h4 className="font-semibold text-green-900 mb-2">
                  Schedule Demo
                </h4>
                <p className="text-green-700 text-sm">
                  See our chatbot in action with a live demonstration
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TableOfContents;
