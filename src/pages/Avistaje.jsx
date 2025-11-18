import React from "react";
import ActivityHeader from "../components/ActivityHeader";
import ActivityGallery from "../components/ActivityGallery";
import ActivityDetails from "../components/ActivityDetails";
import BookingCard from "../components/BookingCard";

export default function Avistaje() {
  const avistajeData = {
    title: "Avistaje de Aves y Fauna",
    subtitle:
      "Observación guiada de biodiversidad local con equipos especializados",
    headerImage:
      "https://www.argentina.gob.ar/sites/default/files/avistaje_de_aves.jpg",
    galleryImages: [
      "https://www.argentina.gob.ar/sites/default/files/avistaje_de_aves.jpg",
      "https://www.clarin.com/2024/10/16/XaS3htCtB_360x240__1.jpg",
      "https://i0.wp.com/endemico.org/wp-content/uploads/2021/01/best-birding-watching.jpeg?fit=800%2C518&ssl=1",
      "https://www.tiempoar.com.ar/wp-content/uploads/2024/02/curso-practico-observacion-de-aves-buenos-dias-birding-2-1-1024x683.jpg",
    ],
    details: {
      description:
        "Sumérgete en el fascinante mundo de la observación de aves y fauna local. Con la guía de expertos en biodiversidad y equipos de alta calidad, tendrás la oportunidad de observar especies únicas en su hábitat natural. Una experiencia educativa y memorable diseñada para conectar con la naturaleza y aprender sobre los ecosistemas locales mientras registramos avistamientos en nuestro diario de campo digital.",
      duration: "4 horas",
      groupSize: "Máximo 6 personas",
      location: "Puntos estratégicos de la reserva",
      difficulty: "Fácil",
      includes: [
        "Guía ornitólogo especializado",
        "Telescopios y binoculares profesionales",
        "Guía de identificación de especies",
        "Desayuno o merienda campestre",
        "Transporte entre puntos de observación",
        "Checklist digital de avistamientos",
        "Seguro de accidentes",
        "Certificado de participación",
      ],
      recommendations: [
        {
          title: "Vestimenta",
          description:
            "Ropa de colores neutros (verde, marrón, beige), calzado cómodo, gorra y abrigo según la temporada. Evitar colores brillantes.",
        },
        {
          title: "Equipo adicional",
          description:
            "Puedes traer tu cámara fotográfica. Te ayudaremos con configuraciones para fotografía de naturaleza.",
        },
        {
          title: "Horarios recomendados",
          description:
            "Salidas al amanecer y atardecer para máxima actividad de aves. Grupos reducidos para mejor experiencia.",
        },
      ],
    },
    price: 3800,
  };

  const handleBooking = (bookingData) => {
    console.log("Reserva de Avistaje:", bookingData);
    alert(
      `¡Reserva realizada para ${bookingData.participants} personas el ${bookingData.date}!`
    );
  };

  return (
    <div className="font-sans bg-gray-50 min-h-screen">
      <ActivityHeader
        title={avistajeData.title}
        subtitle={avistajeData.subtitle}
        image={avistajeData.headerImage}
      />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 px-6 -mt-20 relative z-10">
          <div className="lg:col-span-2">
            <ActivityGallery images={avistajeData.galleryImages} />
            <ActivityDetails details={avistajeData.details} />
          </div>
          <div className="lg:col-span-1">
            <BookingCard price={avistajeData.price} onBook={handleBooking} />
          </div>
        </div>
      </div>
    </div>
  );
}
