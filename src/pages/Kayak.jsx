import React from "react";
import ActivityHeader from "../components/ActivityHeader";
import ActivityGallery from "../components/ActivityGallery";
import ActivityDetails from "../components/ActivityDetails";
import BookingCard from "../components/BookingCard";

export default function Kayak() {
  const kayakData = {
    title: "Kayak en la Naturaleza",
    subtitle: "Navegaciones guiadas para todos los niveles en aguas tranquilas",
    headerImage: "/kayaks.jpg",
    galleryImages: [
      "/kayaks.jpg",
      "https://media.tacdn.com/media/attractions-splice-spp-674x446/0a/00/5b/f5.jpg",
      "https://res.klook.com/images/fl_lossy.progressive,q_65/c_fill,w_3000,h_1687/w_80,x_15,y_15,g_south_west,l_Klook_water_br_trans_yhcmh3/activities/jtq4shjnuuhu3u4sx4m7/Kayakenlanaturaleza-KlookEstadosUnidos.jpg",
      "https://trevelin.tur.ar/wp-content/uploads/2021/11/experiencia-kayak-2.jpg",
    ],
    details: {
      description:
        "Experimenta la serenidad de deslizarte sobre el agua mientras exploras paisajes increíbles. Nuestras navegaciones guiadas están diseñadas para todos los niveles, desde principiantes hasta kayakistas experimentados. Contamos con instructores certificados y equipo de última generación para garantizar tu seguridad y comodidad mientras descubres los rincones más espectaculares de nuestra reserva natural.",
      duration: "2-3 horas",
      groupSize: "Máximo 8 personas",
      location: "Lago Isoró y ríos cercanos",
      difficulty: "Principiante - Intermedio",
      includes: [
        "Equipo completo de kayak",
        "Guía certificado",
        "Chaleco salvavidas",
        "Briefing de seguridad",
        "Snack y bebidas",
        "Fotos del recorrido",
        "Seguro de accidentes",
        "Lockers para pertenencias",
      ],
      recommendations: [
        {
          title: "Qué llevar",
          description:
            "Ropa cómoda que se pueda mojar, calzado deportivo, protector solar, gorra y cambio de ropa seca. Recomendamos traer una toalla.",
        },
        {
          title: "Requisitos",
          description:
            "Saber nadar. No se requiere experiencia previa. Edad mínima: 12 años. Los menores deben ir acompañados.",
        },
        {
          title: "Mejor época",
          description:
            "Todo el año, con condiciones óptimas de septiembre a abril. Salidas matutinas y vespertinas disponibles.",
        },
      ],
    },
    price: 4500,
  };

  const handleBooking = (bookingData) => {
    console.log("Reserva de Kayak:", bookingData);
    // Aquí iría la lógica de reserva
    alert(
      `¡Reserva realizada para ${bookingData.participants} personas el ${bookingData.date}!`
    );
  };

  return (
    <div className="font-sans bg-gray-50 min-h-screen">
      <ActivityHeader
        title={kayakData.title}
        subtitle={kayakData.subtitle}
        image={kayakData.headerImage}
      />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 px-6 -mt-20 relative z-10">
          <div className="lg:col-span-2">
            <ActivityGallery images={kayakData.galleryImages} />
            <ActivityDetails details={kayakData.details} />
          </div>
          <div className="lg:col-span-1">
            <BookingCard price={kayakData.price} onBook={handleBooking} />
          </div>
        </div>
      </div>
    </div>
  );
}
