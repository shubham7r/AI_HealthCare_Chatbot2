import React from "react";

import ShubhamImg from "../../assets/Shubham.jpg";
import ShriramImg from "../../assets/Shriram.jpg";
import ShrikantImg from "../../assets/Shrikant.jpg";
import DrRadhaImg from "../../assets/DrRadha.jpg"; // ✅ fixed path
// 👈 Add a placeholder image (you can replace this with a real one)

const teamMembers = [
  {
    name: "Dr. Radha Shirbhate",
    title: "AI Researcher",
    image: DrRadhaImg,
    linkedin: "https://www.linkedin.com/in/dr-radha-shirbhate-61b15817/",
    bio: "Dr. Radha Shirbhate is an AI researcher specializing in natural language processing and healthcare technology innovations.",
  },
  {
    name: "Shubham Shelke",
    title: "Co-Founder & CEO",
    image: ShubhamImg,
    linkedin: "https://www.linkedin.com/in/shubhamshelke7/",
    bio: "Shubham is a technology entrepreneur with a passion for AI-driven solutions and innovative software development.",
  },
  {
    name: "Shriram Natve",
    title: "Co-Founder & COO",
    image: ShriramImg,
    linkedin: "https://www.linkedin.com/in/shriramnatve/",
    bio: "Shriram is a technology innovator focused on operational excellence and building scalable AI platforms.",
  },
  {
    name: "Shrikant Barapatre",
    title: "Co-Founder & CGO",
    image: ShrikantImg,
    linkedin: "https://www.linkedin.com/in/shrikantbarapatre/",
    bio: "Shrikant is a growth strategist with expertise in marketing, product growth, and business development.",
  },
];

const Team = () => {
  return (
    <section className="w-full bg-white px-6 md:px-20 py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold">Meet Our Team</h2>
        <p className="text-gray-600 mt-2">The people behind our success</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="team-card bg-white rounded-2xl p-6 flex flex-col items-center text-center shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
          >
            {/* Circular Image */}
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-gray-100 shadow-lg mb-6">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Member Information */}
            <h3 className="text-xl font-semibold mb-2 text-gray-800">
              {member.name}
            </h3>
            <p className="text-sm text-blue-600 font-medium mb-3">
              {member.title}
            </p>
            <p className="text-gray-600 mb-4 text-sm leading-relaxed">
              {member.bio}
            </p>

            {/* LinkedIn Link */}
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn Profile
            </a>
          </div>
        ))}
      </div>

      {/* Optional: Additional Styling */}
      <style>{`
        .team-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .team-card:hover {
          transform: translateY(-5px);
        }
        
        .team-card img {
          object-fit: cover;
          object-position: center;
          transition: transform 0.3s ease;
        }
        
        .team-card:hover img {
          transform: scale(1.05);
        }
      `}</style>
    </section>
  );
};

export default Team;
