import React, { useState } from "react";
import { FiZoomIn, FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";

export default function ActivityGallery({ images }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <>
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Image */}
          <div className="lg:col-span-3 relative group">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={images[selectedImage]}
                alt="Main activity"
                className="w-full h-96 lg:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />

              {/* Navigation Arrows */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 rounded-full p-3 shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
              >
                <FiChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 rounded-full p-3 shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
              >
                <FiChevronRight className="w-5 h-5" />
              </button>

              {/* Zoom Button */}
              <button
                onClick={() => setIsModalOpen(true)}
                className="absolute bottom-4 right-4 bg-white/90 hover:bg-white text-gray-800 rounded-full p-3 shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
              >
                <FiZoomIn className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Thumbnails */}
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`relative rounded-2xl overflow-hidden shadow-lg transition-all duration-300 transform ${
                  selectedImage === index
                    ? "ring-4 ring-[#1D3B32] scale-105 shadow-xl"
                    : "hover:scale-105 hover:shadow-xl"
                }`}
              >
                <img
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-32 object-cover"
                />
                {selectedImage === index && (
                  <div className="absolute inset-0 bg-[#1D3B32]/20" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Image Counter */}
        <div className="text-center mt-6">
          <span className="bg-black/70 text-white px-4 py-2 rounded-full text-sm font-medium">
            {selectedImage + 1} / {images.length}
          </span>
        </div>
      </section>

      {/* Modal for fullscreen view */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center">
          <button
            onClick={() => setIsModalOpen(false)}
            className="absolute top-8 right-8 text-white text-2xl z-10 bg-black/50 rounded-full p-3 hover:bg-black/70 transition-colors"
          >
            <FiX className="w-6 h-6" />
          </button>
          <div className="relative max-w-7xl max-h-full">
            <img
              src={images[selectedImage]}
              alt="Fullscreen"
              className="max-w-full max-h-full object-contain"
            />
          </div>
          <button
            onClick={prevImage}
            className="absolute left-8 top-1/2 transform -translate-y-1/2 text-white text-2xl bg-black/50 rounded-full p-4 hover:bg-black/70 transition-colors"
          >
            <FiChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-8 top-1/2 transform -translate-y-1/2 text-white text-2xl bg-black/50 rounded-full p-4 hover:bg-black/70 transition-colors"
          >
            <FiChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </>
  );
}
