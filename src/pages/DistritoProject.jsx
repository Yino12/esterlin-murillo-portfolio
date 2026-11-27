import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Coffee } from 'lucide-react';
import Magnetic from '../components/Magnetic';
import Footer from '../components/Footer';

import distritoCarimali1 from '../assets/distrito-carimali-1.jpg';
import distritoCarimali2 from '../assets/distrito-carimali-2.jpg';
import distritoCarimali3 from '../assets/distrito-carimali-3.jpg';
import distritoCarimali4 from '../assets/distrito-carimali-4.jpg';
import distritoBravetto1 from '../assets/distrito-bravetto-1.jpg';
import distritoBravetto2 from '../assets/distrito-bravetto-2.jpg';

export default function DistritoProject() {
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
                Proyecto 10 · Diseño Gráfico &amp; Pauta Digital
              </span>
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-display uppercase tracking-tight leading-[0.9]">
                DISTRITO
              </h1>
            </div>
            <p className="text-mint/50 text-sm max-w-sm font-normal">
              Piezas gráficas para campañas de pauta digital de Distrito, distribuidor de equipos para
              cocina y cafetería: máquinas de café La Carimali y batidoras Bravetto.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-3xl overflow-hidden border border-darkBorder shadow-2xl">
            <img
              src={distritoCarimali1}
              alt="Pieza publicitaria La Carimali Nimble"
              className="w-full h-full object-cover"
            />
            <img
              src={distritoBravetto1}
              alt="Pieza publicitaria Bravetto 6.2L"
              className="w-full h-full object-cover"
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
              {['Diseño Gráfico', 'Pauta Digital', 'Redes Sociales', 'Key Visual'].map((tag) => (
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
              Piezas publicitarias listas para pauta, por línea de producto.
            </p>
            <p className="text-mint/50 text-base sm:text-lg leading-relaxed max-w-3xl font-normal">
              Diseño de piezas para Instagram y Facebook Ads destacando características clave de cada
              equipo — potencia, capacidad, componentes — con un sistema visual consistente entre
              formatos cuadrados y verticales (historias/reels) para distintas líneas de producto de
              Distrito.
            </p>
          </div>
        </div>
      </section>

      {/* Applied pieces */}
      <section className="relative bg-dark text-mint px-6 sm:px-16 pb-28">
        <div className="max-w-7xl mx-auto space-y-16 border-t border-darkBorder pt-16">

          {/* La Carimali Nimble */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Coffee className="w-5 h-5 text-brand" />
              <h3 className="text-3xl font-display uppercase tracking-tight">La Carimali Nimble</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-start">
              <div className="rounded-2xl overflow-hidden border border-darkBorder">
                <img src={distritoCarimali1} alt="La Carimali Nimble — pieza cuadrada, versión negra" className="w-full h-auto block" />
              </div>
              <div className="rounded-2xl overflow-hidden border border-darkBorder">
                <img src={distritoCarimali2} alt="La Carimali Nimble — pieza vertical, versión negra" className="w-full h-auto block" />
              </div>
              <div className="rounded-2xl overflow-hidden border border-darkBorder">
                <img src={distritoCarimali3} alt="La Carimali Nimble — pieza cuadrada, versión blanca" className="w-full h-auto block" />
              </div>
              <div className="rounded-2xl overflow-hidden border border-darkBorder">
                <img src={distritoCarimali4} alt="La Carimali Nimble — pieza vertical, versión blanca" className="w-full h-auto block" />
              </div>
            </div>
            <p className="text-xs font-mono text-mint/40 uppercase tracking-wider">
              Máquina de espresso profesional — potencia, caldera, grupos y control de preparación
            </p>
          </div>

          {/* Bravetto */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Coffee className="w-5 h-5 text-brand" />
              <h3 className="text-3xl font-display uppercase tracking-tight">Bravetto 6.2L</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
              <div className="rounded-2xl overflow-hidden border border-darkBorder">
                <img src={distritoBravetto1} alt="Bravetto 6.2L — pieza cuadrada" className="w-full h-auto block" />
              </div>
              <div className="rounded-2xl overflow-hidden border border-darkBorder">
                <img src={distritoBravetto2} alt="Bravetto 6.2L — pieza vertical" className="w-full h-auto block" />
              </div>
            </div>
            <p className="text-xs font-mono text-mint/40 uppercase tracking-wider">
              Batidora de pie — capacidad de masa y uso en repostería casera
            </p>
          </div>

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
