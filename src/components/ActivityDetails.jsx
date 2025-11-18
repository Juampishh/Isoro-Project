import React from "react";
import {
  FiClock,
  FiUsers,
  FiMapPin,
  FiAward,
  FiStar,
  FiShield,
} from "react-icons/fi";

export default function ActivityDetails({ details }) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column */}
        <div className="space-y-8">
          {/* Experience Description */}
          <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-[#1D3B32] to-[#2a554a] rounded-2xl flex items-center justify-center">
                <FiStar className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">
                Sobre esta experiencia
              </h2>
            </div>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              {details.description}
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border border-green-100">
                <FiShield className="w-5 h-5 text-[#1D3B32]" />
                <span className="font-semibold text-gray-800">
                  Seguridad garantizada
                </span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl border border-blue-100">
                <FiAward className="w-5 h-5 text-[#1D3B32]" />
                <span className="font-semibold text-gray-800">
                  Guías certificados
                </span>
              </div>
            </div>
          </div>

          {/* Activity Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex items-center gap-4 p-6 bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 bg-gradient-to-br from-[#1D3B32] to-[#2a554a] rounded-2xl flex items-center justify-center">
                <FiClock className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Duración</h4>
                <p className="text-gray-600">{details.duration}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-6 bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 bg-gradient-to-br from-[#1D3B32] to-[#2a554a] rounded-2xl flex items-center justify-center">
                <FiUsers className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Tamaño del grupo</h4>
                <p className="text-gray-600">{details.groupSize}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-6 bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 bg-gradient-to-br from-[#1D3B32] to-[#2a554a] rounded-2xl flex items-center justify-center">
                <FiMapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Ubicación</h4>
                <p className="text-gray-600">{details.location}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-6 bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 bg-gradient-to-br from-[#1D3B32] to-[#2a554a] rounded-2xl flex items-center justify-center">
                <FiAward className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Nivel</h4>
                <p className="text-gray-600">{details.difficulty}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-8">
          {/* What's Included */}
          <div className="bg-gradient-to-br from-[#1D3B32] to-[#2a554a] rounded-3xl p-8 text-white shadow-2xl">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <FiAward className="w-5 h-5" />
              </div>
              Incluye en tu experiencia
            </h3>
            <ul className="space-y-3">
              {details.includes.map((item, index) => (
                <li
                  key={index}
                  className="flex items-center gap-4 p-3 bg-white/10 rounded-xl backdrop-blur-sm"
                >
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Recommendations */}
          <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Recomendaciones
            </h3>
            <div className="space-y-4">
              {details.recommendations.map((rec, index) => (
                <div
                  key={index}
                  className="p-5 bg-gradient-to-r from-gray-50 to-white rounded-2xl border border-gray-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#1D3B32] rounded-full"></div>
                    {rec.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    {rec.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
