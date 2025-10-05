import React, { useState } from "react";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import emailjs from "@emailjs/browser";
import Footer from "./Footer";

function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
    };

    emailjs.init("EO1MCoFKT95SS1oOR"); // Public Key

    emailjs
      .send("service_ng85wk9", "template_71fkjcn", templateParams)
      .then((response) => {
        console.log("Email sent successfully!", response.status, response.text);
        alert("Your message has been sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      })
      .catch((err) => {
        console.error("Failed to send email:", err);
        alert("Oops! Something went wrong, please try again.");
      });
  };

  return (
    <div className="bg-gray-900 min-h-screen flex flex-col relative text-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 py-16 px-5 text-center rounded-b-3xl shadow-lg">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto text-gray-200">
          We’re here to help! Fill out the form below or reach us directly via
          email, phone, or visit us.
        </p>
      </div>

      <main className="flex-grow container mx-auto px-5 -mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Contact Form */}
          <section className="bg-gray-800 shadow-2xl rounded-2xl p-10 flex flex-col justify-between">
            <h2 className="text-2xl font-bold mb-6 text-white">
              Send Us a Message
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Full Name"
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
                required
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
                required
              />

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                rows="6"
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
                required
              ></textarea>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition cursor-pointer"
              >
                Send Message
              </button>
            </form>
          </section>

          {/* Contact Info */}
          <section className="flex flex-col gap-8">
            <div className="grid grid-cols-1 gap-5">
              <div className="flex items-center gap-4 bg-gray-800 p-5 rounded-xl shadow hover:shadow-blue-500 transition">
                <Mail className="text-blue-400" size={28} />
                <div>
                  <p className="font-semibold text-white">Email</p>
                  <p className="text-gray-300">shubhamshelke779@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-gray-800 p-5 rounded-xl shadow hover:shadow-blue-500 transition">
                <Phone className="text-blue-400" size={28} />
                <div>
                  <p className="font-semibold text-white">Phone</p>
                  <p className="text-gray-300">+91 9403579610</p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-gray-800 p-5 rounded-xl shadow hover:shadow-blue-500 transition">
                <MapPin className="text-blue-400" size={28} />
                <div>
                  <p className="font-semibold text-white">Address</p>
                  <p className="text-gray-300">Pune, Maharashtra, India</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Floating Contact Button */}
      <a
        href="#contact-form"
        className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg flex items-center justify-center animate-bounce hover:scale-110 transition z-50"
        title="Contact Us"
      >
        <MessageCircle size={24} />
      </a>

      <Footer />
    </div>
  );
}

export default ContactPage;
