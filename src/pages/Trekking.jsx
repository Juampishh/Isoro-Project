import React from "react";
import ActivityHeader from "../components/ActivityHeader";
import ActivityGallery from "../components/ActivityGallery";
import ActivityDetails from "../components/ActivityDetails";
import BookingCard from "../components/BookingCard";

export default function Trekking() {
  const trekkingData = {
    title: "Trekking y Senderos",
    subtitle: "Caminatas interpretativas por la reserva natural",
    headerImage:
      "https://static01.nyt.com/images/2023/05/30/multimedia/22WNT-BEGINNERS-HIKING5-vkmt-esp5/22WNT-BEGINNERS-HIKING5-vkmt-superJumbo.jpg",
    galleryImages: [
      "https://static01.nyt.com/images/2023/05/30/multimedia/22WNT-BEGINNERS-HIKING5-vkmt-esp5/22WNT-BEGINNERS-HIKING5-vkmt-superJumbo.jpg",
      "https://visitsalta.ar/wp-content/uploads/2025/05/1236-125009-resizedBAJACF2013002Saltametansanlorenzo5D2-2303.jpg",
      "https://cdn.bookatrekking.com/data/images/2023/06/madeira-hiker.webp",
      "https://www.cadena3.com/admin/playerswf/fotos/ARCHI_986406.jpg",
    ],
    details: {
      description:
        "Descubre los secretos mejor guardados de nuestra reserva natural a través de senderos cuidadosamente seleccionados. Nuestros guías especializados te acompañarán en un viaje interpretativo donde conocerás la flora y fauna local, historias del lugar, técnicas de conservación y los ecosistemas únicos que hacen de Isoró un destino excepcional para los amantes del senderismo.",
      duration: "3-4 horas",
      groupSize: "Máximo 12 personas",
      location: "Reserva Natural Isoró",
      difficulty: "Todos los niveles",
      includes: [
        "Guía especializado en naturaleza",
        "Binoculares para observación",
        "Agua y snacks energéticos",
        "Bastones de trekking",
        "Mapa de la reserva",
        "Seguro de accidentes",
        "Material educativo",
        "Transporte interno",
      ],
      recommendations: [
        {
          title: "Equipamiento",
          description:
            "Calzado cómodo para caminar, ropa en capas, gorra, protector solar, mochila pequeña y cámara fotográfica.",
        },
        {
          title: "Preparación",
          description:
            "Recomendamos desayunar bien, llevar una botella de agua reutilizable y llegar 15 minutos antes de la salida.",
        },
        {
          title: "Observaciones",
          description:
            "Actividad apta para niños desde 8 años. Recorremos entre 5-8 km según el grupo. Paradas frecuentes para observación.",
        },
      ],
    },
    price: 3200,
  };

  const handleBooking = (bookingData) => {
    console.log("Reserva de Trekking:", bookingData);
    alert(
      `¡Reserva realizada para ${bookingData.participants} personas el ${bookingData.date}!`
    );
  };

  return (
    <div className="font-sans bg-gray-50 min-h-screen">
      <ActivityHeader
        title={trekkingData.title}
        subtitle={trekkingData.subtitle}
        image={trekkingData.headerImage}
      />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 px-6 -mt-20 relative z-10">
          <div className="lg:col-span-2">
            <ActivityGallery images={trekkingData.galleryImages} />
            <ActivityDetails details={trekkingData.details} />
          </div>
          <div className="lg:col-span-1">
            <BookingCard price={trekkingData.price} onBook={handleBooking} />
          </div>
        </div>
      </div>
    </div>
  );
}
