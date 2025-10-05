import React, { useRef, useEffect, useState } from "react";
import VanillaTilt from "vanilla-tilt";
import { ShieldCheck, CalendarDays, Clock3 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import LoginModal from "../auth/LoginModal"; // ✅ fixed path

const HeroSection = () => {
  const navigate = useNavigate();
  const tiltRef = useRef(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  useEffect(() => {
    if (tiltRef.current) {
      VanillaTilt.init(tiltRef.current, {
        max: 15,
        speed: 400,
        glare: true,
        "max-glare": 0.3,
      });
    }
  }, []);

  return (
    <div>
      {/* Hero Banner */}
      <div className="w-full bg-gradient-to-r from-purple-100 via-purple-200 to-purple-300 pt-15 px-6 md:px-16 shadow-none">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-8 py-10">
          {/* Left: Text Content */}
          <div className="md:w-1/2 space-y-6">
            <h1 className="text-3xl md:text-4xl font-bold leading-tight text-gray-900">
              AI Healthcare Chatbots{" "}
              <span className="text-purple-600">
                Instant Medical Help, Anytime, Anywhere.
              </span>
            </h1>

            <div className="text-gray-800 space-y-2">
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-purple-600 w-5 h-5" />
                <span>AI & Solutions</span>
              </div>
              <div className="flex items-center gap-3">
                <CalendarDays className="text-purple-600 w-5 h-5" />
                <span> Oct 4 , 2025</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock3 className="text-purple-600 w-5 h-5" />
                <span>2 mins read</span>
              </div>
            </div>

            {/* Buttons */}
            <div className="mt-6 flex gap-4">
              <button
                onClick={() => setIsLoginOpen(true)}
                className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-md transition text-white cursor-pointer"
              >
                Get Started 
              </button>

              {/* Conditionally render modal */}
              {isLoginOpen && (
                <LoginModal onClose={() => setIsLoginOpen(false)} />
              )}
            </div>
          </div>

          {/* Right: Banner Image */}
          <div className="md:w-1/2 flex items-end">
            <div ref={tiltRef}>
              <img
                src="https://static.vecteezy.com/system/resources/previews/054/587/264/non_2x/isolated-ai-chatbot-interaction-a-design-innovation-free-png.png"
                alt="Healthcare Chatbot"
                className="rounded-2xl w-[300px] h-auto object-cover 
                 shadow-[0_20px_50px_rgba(8,_112,_184,_0.7)] 
                 transition-all duration-300 hover:scale-105 hover:shadow-[0_30px_60px_rgba(8,_112,_184,_0.8)] 
                 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-5">
        {/* Spacing between sections */}
        <div className="py-16"></div>
        {/* Executive Summary */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 mb-8 border border-blue-100">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
            Healthcare AI Revolution 2025
          </h3>
          <p className="text-lg text-gray-700 text-center leading-relaxed">
            Our comprehensive analysis of AI-powered healthcare chatbots reveals
            a transformative shift in patient care delivery, combining
            cutting-edge technology with unparalleled security and user
            experience.
          </p>
        </div>

        {/* Core Value Propositions */}
        <div className="grid md:grid-cols-2 gap-8 mb-10">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">
                  Enterprise-Grade Security
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  All evaluated solutions maintain strict HIPAA compliance with
                  end-to-end encryption, ensuring complete protection of
                  sensitive patient health information and medical records.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">
                  Operational Excellence
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  Streamline healthcare workflows with automated appointment
                  scheduling, intelligent triage systems, and real-time patient
                  communication, reducing administrative overhead by up to 65%.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-purple-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">
                  Enhanced Patient Experience
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  Provide 24/7 instant support with personalized health
                  recommendations, medication adherence tracking, and proactive
                  wellness monitoring, increasing patient satisfaction scores by
                  40%+.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-orange-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                  />
                </svg>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">
                  Advanced AI Capabilities
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  Leverage state-of-the-art natural language processing and
                  machine learning algorithms for accurate symptom assessment,
                  clinical decision support, and predictive health analytics.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Innovation Section */}
        <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm mb-10">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Technical Innovation & Capabilities
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                  />
                </svg>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">
                Natural Language Understanding
              </h4>
              <p className="text-sm text-gray-600">
                Advanced NLP models trained on medical literature for accurate
                symptom interpretation
              </p>
            </div>

            <div className="text-center p-4">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">
                Predictive Analytics
              </h4>
              <p className="text-sm text-gray-600">
                Machine learning algorithms for early intervention and
                personalized care plans
              </p>
            </div>

            <div className="text-center p-4">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">
                Enterprise Integration
              </h4>
              <p className="text-sm text-gray-600">
                Seamless EHR integration and interoperability with existing
                healthcare systems
              </p>
            </div>
          </div>
        </div>

        {/* Target Audience & Applications */}
        <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Designed for Healthcare Innovation
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <svg
                  className="w-6 h-6 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
              <h4 className="font-semibold text-gray-900 mb-1">
                Healthcare Providers
              </h4>
              <p className="text-xs text-gray-600">Hospitals & Clinics</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <svg
                  className="w-6 h-6 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                  />
                </svg>
              </div>
              <h4 className="font-semibold text-gray-900 mb-1">Developers</h4>
              <p className="text-xs text-gray-600">AI & Software Engineers</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <svg
                  className="w-6 h-6 text-purple-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>
              <h4 className="font-semibold text-gray-900 mb-1">
                Healthcare Organizations
              </h4>
              <p className="text-xs text-gray-600">Enterprise Solutions</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <svg
                  className="w-6 h-6 text-orange-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <h4 className="font-semibold text-gray-900 mb-1">Researchers</h4>
              <p className="text-xs text-gray-600">Medical & AI Innovation</p>
            </div>
          </div>

          <div className="mt-8 p-6 bg-white rounded-xl border border-blue-100">
            <p className="text-gray-700 text-center font-medium">
              Our comprehensive evaluation framework assesses solutions across{" "}
              <span className="text-blue-600">accuracy</span>,
              <span className="text-blue-600"> scalability</span>,{" "}
              <span className="text-blue-600">integration capabilities</span>,
              <span className="text-blue-600"> user experience</span>, and{" "}
              <span className="text-blue-600">regulatory compliance</span>
              to guide your digital transformation journey.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
