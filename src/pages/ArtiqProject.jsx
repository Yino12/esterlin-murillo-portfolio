import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ExternalLink, Snowflake } from 'lucide-react';
import Magnetic from '../components/Magnetic';
import Footer from '../components/Footer';

import artiqKeyVisual from '../assets/artiq-key-visual.jpg';
import artiqLogoDark from '../assets/artiq-logo-dark.png';
import artiqEmprendeGrid from '../assets/artiq-emprende-grid.jpg';
import artiqEmprendeGranizadora from '../assets/artiq-emprende-granizadora.jpg';
import artiqEmprendeHielera from '../assets/artiq-emprende-hielera.jpg';
import artiqTemporada1 from '../assets/artiq-temporada-1.jpg';
import artiqTemporada2 from '../assets/artiq-temporada-2.jpg';
import artiqAniversarioBanner from '../assets/artiq-aniversario-banner.jpg';
import artiqAniversarioStorie from '../assets/artiq-aniversario-storie.jpg';
import artiqAniversario3 from '../assets/artiq-aniversario-3.jpg';
import artiqBlackDays1 from '../assets/artiq-black-days-1.jpg';
import artiqBlackDays2 from '../assets/artiq-black-days-2.jpg';
import artiqBlackDays3 from '../assets/artiq-black-days-3.jpg';
import artiqFeriaFlores1 from '../assets/artiq-feria-flores-1.jpg';
import artiqFeriaFlores2 from '../assets/artiq-feria-flores-2.jpg';
import artiqMundial1 from '../assets/artiq-mundial-1.jpg';
import artiqMundial2 from '../assets/artiq-mundial-2.jpg';
import artiqMundial3 from '../assets/artiq-mundial-3.jpg';
import artiqGeneral1 from '../assets/artiq-general-1.jpg';
import artiqGeneral2 from '../assets/artiq-general-2.jpg';

const seasonCampaigns = [
  {
    title: 'Temporada de Ofertas',
    caption: 'Campaña "Temporada de Ofertas" — piezas individuales por producto',
    images: [
      { src: artiqTemporada1, alt: 'Temporada de Ofertas — granizadora 1 tanque' },
      { src: artiqTemporada2, alt: 'Temporada de Ofertas — máquina de hielo 900 kg' },
    ],
  },
  {
    title: 'Aniversario ARTIQ',
    caption: 'Campaña "Aniversario ARTIQ" — precios especiales y acceso anticipado',
    images: [
      { src: artiqAniversarioBanner, alt: 'Aniversario ARTIQ — banner principal' },
      { src: artiqAniversarioStorie, alt: 'Aniversario ARTIQ — historia' },
      { src: artiqAniversario3, alt: 'Aniversario ARTIQ — granizadora acceso anticipado' },
    ],
  },
  {
    title: 'Black Days',
    caption: 'Campaña "Black Days" — descuentos y bonos por compra',
    images: [
      { src: artiqBlackDays1, alt: 'Black Days — descuento dispensador 2 tanques' },
      { src: artiqBlackDays2, alt: 'Black Days — historia granizadora y hielera' },
      { src: artiqBlackDays3, alt: 'Black Days — granizadora 1 tanque' },
    ],
  },
  {
    title: 'Feria de las Flores',
    caption: 'Campaña "Feria de las Flores" — edición especial Medellín',
    images: [
      { src: artiqFeriaFlores1, alt: 'Feria de las Flores — dispensadores de bebidas' },
      { src: artiqFeriaFlores2, alt: 'Feria de las Flores — pieza alterna' },
    ],
  },
  {
    title: 'Mundial',
    caption: 'Campaña "Mundial" — equipos mundialistas',
    images: [
      { src: artiqMundial1, alt: 'Mundial — granizadora 1 tanque' },
      { src: artiqMundial2, alt: 'Mundial — categoría hieleras' },
      { src: artiqMundial3, alt: 'Mundial — granizadora 2 tanques' },
    ],
  },
  {
    title: 'General',
    caption: 'Piezas de catálogo general — categorías por línea de producto',
    images: [
      { src: artiqGeneral1, alt: 'General — categoría dispensadores' },
      { src: artiqGeneral2, alt: 'General — categoría hieleras' },
    ],
  },
];

const mainColors = [
  { hex: '#BFE6FF', label: 'Azul claro' },
  { hex: '#0DA6D8', label: 'Azul principal' },
  { hex: '#006074', label: 'Azul profundo' },
  { hex: '#002C36', label: 'Azul oscuro' },
  { hex: '#111E2F', label: 'Casi negro' },
];

const complementaryColors = [
  { hex: '#E9C46B', label: 'Ámbar' },
  { hex: '#D1E67F', label: 'Verde lima' },
];

export default function ArtiqProject() {
  return (
    <>
      {/* Back to portfolio */}
      <div className="bg-dark text-mint px-6 sm:px-16 pt-8">
        <div className="max-w-7xl mx-auto">
          <Link
            to="/#work"
            className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-mint/60 hover:text-brand transition-colors"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Volver a Trabajos</span>
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section className="relative bg-dark text-mint px-6 sm:px-16 pt-8 pb-16">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 border-b border-darkBorder pb-8">
            <div>
              <span className="text-xs font-bold text-brand uppercase tracking-widest block mb-2">
                Proyecto 01 · Branding &amp; Key Visuals
              </span>
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-display uppercase tracking-tight leading-[0.9]">
                ARTIQ
              </h1>
            </div>
            <p className="text-mint/50 text-sm max-w-sm font-normal">
              Manual de marca y key visuals de campaña para ARTIQ, marca especializada en equipos de refrigeración para negocios: granizadoras, máquinas de hielo y dispensadores de bebidas — organizados por temporada.
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden border border-darkBorder shadow-2xl">
            <img
              src={artiqKeyVisual}
              alt="Key visual Emprende con ARTIQ"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="relative bg-dark text-mint px-6 sm:px-16 pb-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 border-t border-darkBorder pt-16">
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-2xl font-display uppercase tracking-tight text-mint/60">
              Sobre el proyecto
            </h3>
            <div className="flex flex-wrap gap-2 pt-2">
              {['Branding', 'Manual de Marca', 'Key Visual', 'Diseño Publicitario'].map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-mono text-mint/60 bg-mint/5 px-2.5 py-1 rounded-md"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <p className="text-2xl sm:text-3xl font-display uppercase tracking-tight text-mint leading-snug">
              Identidad visual consistente, aplicada a campañas reales de venta.
            </p>
            <p className="text-mint/50 text-base sm:text-lg leading-relaxed max-w-3xl font-normal">
              El trabajo incluyó la definición del sistema de marca de ARTIQ (logotipo, paleta de color
              y tipografía) y su aplicación a piezas publicitarias para redes sociales, ofertas y el
              banner principal de su sitio web — manteniendo coherencia visual entre todas las piezas,
              sin importar el canal.
            </p>
            <a
              href="https://www.artiq.com.co"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-mono text-brand hover:text-mint transition-colors border border-brand/30 hover:border-brand px-4 py-2 rounded-full w-fit"
            >
              <span>www.artiq.com.co</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Logo + Colors */}
      <section className="relative bg-dark text-mint px-6 sm:px-16 pb-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 border-t border-darkBorder pt-16">
          {/* Logo */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono text-mint/50 uppercase tracking-wider">Logotipo</h3>
            <div className="rounded-2xl overflow-hidden border border-darkBorder">
              <img src={artiqLogoDark} alt="Logotipo ARTIQ" className="w-full h-auto" />
            </div>
          </div>

          {/* Colors */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono text-mint/50 uppercase tracking-wider">Paleta de Color</h3>
            <div className="rounded-2xl overflow-hidden border border-darkBorder grid grid-cols-5">
              {mainColors.map((c) => (
                <div key={c.hex} className="aspect-square flex items-end p-2" style={{ backgroundColor: c.hex }}>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/30 text-white">
                    {c.hex}
                  </span>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3">
              {complementaryColors.map((c) => (
                <div
                  key={c.hex}
                  className="rounded-xl p-4 flex items-center justify-between border border-darkBorder"
                  style={{ backgroundColor: c.hex }}
                >
                  <span className="text-xs font-mono text-ink/70">{c.label}</span>
                  <span className="text-xs font-mono font-bold text-ink">{c.hex}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-6 pt-2 text-sm text-mint/60">
              <span><span className="text-mint font-semibold">Inter</span> — tipografía principal</span>
              <span><span className="text-mint font-semibold">Sansation</span> — tipografía alterna</span>
            </div>
          </div>
        </div>
      </section>

      {/* Applied pieces */}
      <section className="relative bg-dark text-mint px-6 sm:px-16 pb-28">
        <div className="max-w-7xl mx-auto space-y-8 border-t border-darkBorder pt-16">
          <div className="flex items-center gap-3">
            <Snowflake className="w-5 h-5 text-brand" />
            <h3 className="text-3xl font-display uppercase tracking-tight">Piezas Aplicadas</h3>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl overflow-hidden border border-darkBorder">
              <img src={artiqEmprendeGrid} alt="Piezas de campaña Emprende con ARTIQ" className="w-full h-auto object-cover" />
            </div>
            <p className="text-xs font-mono text-mint/40 uppercase tracking-wider">
              Campaña "Emprende con ARTIQ" — banners y piezas cuadradas
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start pt-2">
              <div className="rounded-2xl overflow-hidden border border-darkBorder">
                <img src={artiqEmprendeGranizadora} alt="Emprende con ARTIQ — granizadora" className="w-full h-auto block" />
              </div>
              <div className="rounded-2xl overflow-hidden border border-darkBorder">
                <img src={artiqEmprendeHielera} alt="Emprende con ARTIQ — máquina de hielo 900 kg" className="w-full h-auto block" />
              </div>
            </div>
          </div>

          {seasonCampaigns.map((campaign) => (
            <div key={campaign.title} className="space-y-6">
              <h4 className="text-xl font-display uppercase tracking-tight text-mint/80">
                {campaign.title}
              </h4>
              <div className={`grid grid-cols-1 sm:grid-cols-2 ${campaign.images.length >= 3 ? 'lg:grid-cols-3' : ''} gap-4 items-start`}>
                {campaign.images.map((img) => (
                  <div key={img.src} className="rounded-2xl overflow-hidden border border-darkBorder">
                    <img src={img.src} alt={img.alt} className="w-full h-auto block" />
                  </div>
                ))}
              </div>
              <p className="text-xs font-mono text-mint/40 uppercase tracking-wider">
                {campaign.caption}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Next / CTA */}
      <section className="relative bg-dark text-mint px-6 sm:px-16 pb-24">
        <div className="max-w-7xl mx-auto flex justify-center border-t border-darkBorder pt-16">
          <Magnetic>
            <Link
              to="/#work"
              className="group relative inline-flex items-center gap-4 px-10 py-6 rounded-full border border-brand/30 bg-darkCard text-mint hover:bg-brand hover:text-ink hover:border-brand transition-all duration-300 font-display uppercase text-base shadow-2xl"
            >
              <span>Ver Más Proyectos</span>
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
          </Magnetic>
        </div>
      </section>

      <Footer />
    </>
  );
}
