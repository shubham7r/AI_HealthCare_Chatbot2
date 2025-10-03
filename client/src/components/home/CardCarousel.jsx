// src/components/CardCarousel.jsx
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Zap,
  Shield,
  Clock,
  Users,
} from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const CardCarousel = ({ cards }) => {
  return (
    <div className="w-full bg-gradient-to-b from-white to-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-4 border border-blue-200">
            Enterprise Healthcare Solutions
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            AI-Powered Healthcare Applications
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover how intelligent chatbots are transforming patient care,
            streamlining operations, and enhancing healthcare delivery across
            multiple specialties.
          </p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-4xl mx-auto">
          <div className="text-center p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
            <Zap className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">40%</div>
            <div className="text-sm text-gray-600">Efficiency Gain</div>
          </div>
          <div className="text-center p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
            <Users className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">50K+</div>
            <div className="text-sm text-gray-600">Patients Served</div>
          </div>
          <div className="text-center p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
            <Shield className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">HIPAA</div>
            <div className="text-sm text-gray-600">Compliant</div>
          </div>
          <div className="text-center p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
            <Clock className="w-8 h-8 text-orange-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">24/7</div>
            <div className="text-sm text-gray-600">Support</div>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative group">
          <Swiper
            spaceBetween={32}
            centeredSlides={false}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
              renderBullet: function (index, className) {
                return (
                  <span class="${className} !bg-gradient-to-r from-blue-500 to-purple-500 !shadow-lg"></span>
                );
              },
            }}
            navigation={{
              nextEl: ".swiper-button-next-custom",
              prevEl: ".swiper-button-prev-custom",
            }}
            modules={[Autoplay, Pagination, Navigation]}
            breakpoints={{
              320: { slidesPerView: 1 },
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 3 },
            }}
            className="pb-16"
          >
            {cards.map((card, index) => (
              <SwiperSlide key={index}>
                <div className="group/card bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 ease-out overflow-hidden border border-gray-100 hover:border-blue-200 cursor-pointer h-full flex flex-col transform hover:-translate-y-2">
                  {/* Image Container */}
                  <div className="relative overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-64 object-cover transition-transform duration-700 group-hover/card:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500"></div>

                    {/* Hover Arrow Indicator */}
                    <div className="absolute bottom-4 right-4 opacity-0 group-hover/card:opacity-100 transition-all duration-300 transform translate-y-2 group-hover/card:translate-y-0">
                      <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg border border-blue-100">
                        <ArrowRight className="w-4 h-4 text-blue-600" />
                      </div>
                    </div>
                  </div>

                  {/* Content Container */}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex-1">
                      {/* Title */}
                      <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight group-hover/card:text-blue-600 transition-colors duration-300">
                        {card.title}
                      </h3>

                      {/* Description */}
                      <p className="text-gray-600 leading-relaxed mb-4 text-sm">
                        {card.description}
                      </p>

                      {/* Features List */}
                      {card.features && (
                        <ul className="space-y-2">
                          {card.features
                            .slice(0, 3)
                            .map((feature, featureIndex) => (
                              <li
                                key={featureIndex}
                                className="flex items-center gap-3 text-sm text-gray-500 group/feature"
                              >
                                <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full group-hover/feature:scale-125 transition-transform duration-300"></div>
                                <span className="group-hover/feature:text-gray-700 transition-colors duration-300">
                                  {feature}
                                </span>
                              </li>
                            ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Enhanced Custom Navigation Buttons */}
          <div className="swiper-button-prev-custom absolute left-0 top-1/2 transform -translate-y-1/2 z-10 w-14 h-14 bg-white shadow-2xl rounded-full flex items-center justify-center cursor-pointer hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-300 -translate-x-7 opacity-0 group-hover:opacity-100 border border-gray-200 hover:border-blue-200">
            <ChevronLeft className="w-6 h-6 text-gray-700 hover:text-blue-600 transition-colors" />
          </div>
          <div className="swiper-button-next-custom absolute right-0 top-1/2 transform -translate-y-1/2 z-10 w-14 h-14 bg-white shadow-2xl rounded-full flex items-center justify-center cursor-pointer hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-300 translate-x-7 opacity-0 group-hover:opacity-100 border border-gray-200 hover:border-blue-200">
            <ChevronRight className="w-6 h-6 text-gray-700 hover:text-blue-600 transition-colors" />
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        .swiper-pagination-bullet {
          background: #e5e7eb;
          opacity: 0.7;
          width: 8px;
          height: 8px;
          transition: all 0.4s ease;
        }
        .swiper-pagination-bullet-active {
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          opacity: 1;
          width: 32px;
          border-radius: 16px;
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
        }
        .swiper-pagination {
          position: relative !important;
          margin-top: 2rem !important;
        }
      `}</style>
    </div>
  );
};

export default CardCarousel;
