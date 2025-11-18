import React, { useState } from "react";
import {
  FiCalendar,
  FiUser,
  FiDollarSign,
  FiCheck,
  FiClock,
  FiHeart,
  FiShield,
} from "react-icons/fi";

export default function BookingCard({ price, onBook }) {
  const [date, setDate] = useState("");
  const [participants, setParticipants] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  const totalPrice = price * participants;

  const handleBooking = () => {
    if (!date) {
      alert("Por favor selecciona una fecha");
      return;
    }
    onBook({ date, participants, totalPrice });
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden sticky top-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#1D3B32] to-[#2a554a] p-6 text-white relative">
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
        >
          <FiHeart
            className={`w-5 h-5 ${
              isFavorite ? "fill-red-500 text-red-500" : ""
            }`}
          />
        </button>

        <div className="text-center">
          <div className="flex items-center justify-center gap-2 text-3xl font-bold mb-1">
            <FiDollarSign className="text-2xl" />
            <span>{price.toLocaleString()}</span>
          </div>
          <p className="text-white/80 text-sm">por persona</p>
        </div>
      </div>

      {/* Booking Form */}
      <div className="p-6 space-y-6">
        {/* Date Picker */}
        <div className="space-y-3">
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
            <FiCalendar className="text-[#1D3B32]" />
            Fecha de la experiencia
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={new Date().toISOString().split("T")[0]}
            className="w-full px-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#1D3B32] focus:border-transparent transition-all duration-200 hover:border-gray-300"
          />
        </div>

        {/* Participants */}
        <div className="space-y-3">
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
            <FiUser className="text-[#1D3B32]" />
            Participantes
          </label>
          <div className="relative">
            <select
              value={participants}
              onChange={(e) => setParticipants(parseInt(e.target.value))}
              className="w-full px-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#1D3B32] focus:border-transparent appearance-none transition-all duration-200 hover:border-gray-300"
            >
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <option key={num} value={num}>
                  {num} persona{num > 1 ? "s" : ""}
                </option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
              <div className="w-2 h-2 border-r-2 border-b-2 border-gray-400 transform rotate-45"></div>
            </div>
          </div>
        </div>

        {/* Price Summary */}
        <div className="bg-gray-50 rounded-2xl p-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">
              {participants} × ${price.toLocaleString()}
            </span>
            <span className="font-semibold">
              ${totalPrice.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between text-lg font-bold border-t border-gray-200 pt-2">
            <span>Total</span>
            <span className="text-[#1D3B32]">
              ${totalPrice.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Book Button */}
        <button
          onClick={handleBooking}
          disabled={!date}
          className="w-full bg-gradient-to-r from-[#1D3B32] to-[#2a554a] text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:transform-none disabled:hover:shadow-lg flex items-center justify-center gap-2"
        >
          <FiCheck className="w-5 h-5" />
          Reservar ahora
        </button>

        {/* Features */}
        <div className="space-y-3 pt-4 border-t border-gray-200">
          <div className="flex items-center gap-3 text-sm text-gray-600">
            <FiClock className="w-4 h-4 text-[#1D3B32]" />
            <span>Cancelación gratuita hasta 24h antes</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-600">
            <FiCheck className="w-4 h-4 text-[#1D3B32]" />
            <span>Confirmación inmediata</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-600">
            <FiUser className="w-4 h-4 text-[#1D3B32]" />
            <span>Guía en español incluido</span>
          </div>
        </div>

        {/* Security Badge */}
        <div className="text-center pt-4 border-t border-gray-200">
          <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full text-xs font-medium">
            <FiShield className="w-3 h-3" />
            Reserva segura · Pago protegido
          </div>
        </div>
      </div>
    </div>
  );
}
