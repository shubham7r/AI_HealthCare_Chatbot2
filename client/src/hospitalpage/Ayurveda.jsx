import React, { useState } from "react";
import Footer from "../components/Footer";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

const Ayurveda = () => {
  const [hospitals, setHospitals] = useState([]);
  const [userLocation, setUserLocation] = useState(null);

  const treatments = [
    {
      title: "Panchakarma",
      desc: "A detox therapy that restores balance in the body.",
    },
    {
      title: "Abhyanga",
      desc: "A warm oil massage to improve circulation & calm the mind.",
    },
    {
      title: "Shirodhara",
      desc: "A relaxing therapy where warm oil is poured on the forehead.",
    },
    {
      title: "Herbal Remedies",
      desc: "Personalized herbal medicines for various conditions.",
    },
    {
      title: "Yoga & Meditation",
      desc: "Mind–body techniques for overall wellness.",
    },
  ];

  const [mapLoaded, setMapLoaded] = useState(false);

  const findHospitals = () => {
    if (!mapLoaded) {
      alert("Please wait, map is loading...");
      return;
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const location = { lat: latitude, lng: longitude };
          setUserLocation(location);

          // PlacesService works only after Google Maps is loaded
          const service = new window.google.maps.places.PlacesService(
            document.createElement("div")
          );
          const request = {
            location: new window.google.maps.LatLng(latitude, longitude),
            radius: 5000,
            keyword: "Ayurveda hospital",
          };

          service.nearbySearch(request, (results, status) => {
            if (status === window.google.maps.places.PlacesServiceStatus.OK) {
              setHospitals(results);
            } else {
              alert("No nearby Ayurveda hospitals found.");
            }
          });
        },
        () => {
          alert("Please allow location access to find nearby hospitals.");
        }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <main className="flex-grow px-6 py-10 max-w-6xl mx-auto w-full">
        {/* Hero */}
        <div className="bg-gradient-to-r from-green-100 to-green-50 p-6 rounded-2xl shadow">
          <h1 className="text-3xl md:text-4xl font-bold text-green-800">
            Ayurveda Treatments
          </h1>
          <p className="mt-3 text-gray-700 text-lg">
            Discover ancient Ayurvedic therapies that focus on holistic healing,
            balancing body, mind, and spirit.
          </p>
        </div>

        {/* Treatments */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {treatments.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow hover:shadow-lg transition p-5 flex flex-col items-center text-center"
            >
              <h2 className="text-xl font-semibold text-green-700">
                {item.title}
              </h2>
              <p className="mt-2 text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Find Hospitals */}
        <div className="mt-12 text-center">
          <LoadScript
            googleMapsApiKey="YOUR_GOOGLE_MAPS_API_KEY"
            libraries={["places"]}
            onLoad={() => setMapLoaded(true)}
          >
            <button
              onClick={findHospitals}
              className="px-6 py-3 rounded-full bg-green-600 text-white hover:bg-green-700 transition"
            >
              Find Ayurveda Hospitals Near Me
            </button>

            {/* List */}
            <div className="mt-6 space-y-3 max-w-2xl mx-auto">
              {hospitals.map((hospital, index) => (
                <div
                  key={index}
                  className="bg-white p-4 rounded shadow text-left"
                >
                  <h3 className="font-semibold text-green-700">
                    {hospital.name}
                  </h3>
                  <p className="text-gray-600">{hospital.vicinity}</p>
                </div>
              ))}
            </div>

            {/* Map */}
            {userLocation && (
              <div className="mt-6 h-64 rounded shadow overflow-hidden">
                <GoogleMap
                  mapContainerStyle={{ width: "100%", height: "100%" }}
                  center={userLocation}
                  zoom={14}
                >
                  <Marker position={userLocation} />
                  {hospitals.map((hospital, i) => (
                    <Marker
                      key={i}
                      position={{
                        lat: hospital.geometry.location.lat(),
                        lng: hospital.geometry.location.lng(),
                      }}
                    />
                  ))}
                </GoogleMap>
              </div>
            )}
          </LoadScript>
        </div>

        {/* Book Consultation */}
        <div className="mt-12 text-center">
          <button className="px-6 py-3 rounded-full bg-green-600 text-white hover:bg-green-700 transition">
            Book Ayurveda Consultation
          </button>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Ayurveda;
