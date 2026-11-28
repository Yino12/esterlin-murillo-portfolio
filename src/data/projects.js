import artiqKeyVisual from '../assets/artiq-key-visual.jpg';
import dermaskincareSite from '../assets/dermaskincare-site.jpg';
import lasertechLumenisSite from '../assets/lasertech-lumenis-site.jpg';
import lasertechMainSite from '../assets/lasertech-main-site.jpg';
import distritoCarimali1 from '../assets/distrito-carimali-1.jpg';
import previewDermaskincare from '../assets/preview-dermaskincare.mp4';
import previewLumenis from '../assets/preview-lumenis.mp4';
import previewLasertech from '../assets/preview-lasertech.mp4';

export const projects = [
  {
    id: '01',
    title: 'ARTIQ',
    category: 'Branding & Key Visuals',
    year: '2026',
    src: artiqKeyVisual,
    color: '#002C36',
    slug: 'artiq',
    previewAnimate: true,
    description: 'Manual de marca y key visuals de campaña para ARTIQ, organizados por temporada: Emprende con ARTIQ, Temporada de Ofertas, Aniversario, Black Days, Feria de las Flores, Mundial y piezas de catálogo general.',
    tags: ['Branding', 'Manual de Marca', 'Key Visual', 'Diseño Publicitario']
  },
  {
    id: '02',
    title: 'DERMA SKINCARE',
    category: 'Desarrollo Web & Marketing Digital',
    year: '2026',
    src: dermaskincareSite,
    color: '#0E1B2A',
    link: 'https://dermaskincare.com.co',
    previewVideo: previewDermaskincare,
    description: 'Sitio web en WordPress/Elementor para clínica de depilación láser y rejuvenecimiento facial en Medellín, además de marketing digital y redes sociales para la marca.',
    tags: ['WordPress', 'Elementor', 'Marketing Digital', 'Redes Sociales']
  },
  {
    id: '03',
    title: 'LUMENIS LASER SERVICE',
    category: 'Sitio Web Corporativo',
    year: '2026',
    src: lasertechLumenisSite,
    color: '#0B1A33',
    link: 'https://lumenislasersrepairandservice.lasertech.com.co',
    previewVideo: previewLumenis,
    description: 'Sitio web en WordPress/Elementor para servicio técnico especializado de equipos láser Lumenis (diagnóstico, reparación, calibración y mantenimiento).',
    tags: ['WordPress', 'Elementor', 'Sitio Corporativo', 'Servicio Técnico']
  },
  {
    id: '04',
    title: 'LASERTECH MEDICAL',
    category: 'Sitio Web & Catálogo de Equipos',
    year: '2026',
    src: lasertechMainSite,
    color: '#0B1420',
    link: 'https://lasertech.com.co',
    previewVideo: previewLasertech,
    description: 'Sitio web principal de LaserTech, catálogo de equipos médicos láser (Lumenis, endoscopios) y formulario de contacto para cotizaciones.',
    tags: ['WordPress', 'Elementor', 'Catálogo', 'Equipos Médicos']
  },
  {
    id: '05',
    title: 'DISTRITO · PAUTA DIGITAL',
    category: 'Diseño Gráfico & Pauta Digital',
    year: '2026',
    src: distritoCarimali1,
    color: '#1D1510',
    slug: 'distrito',
    previewAnimate: true,
    description: 'Piezas gráficas para campañas de pauta digital (Instagram y Facebook Ads) de Distrito, distribuidor de equipos para cocina y cafetería: máquinas de café La Carimali, batidoras Bravetto, molinos y kits de regalo, organizadas por campaña.',
    tags: ['Diseño Gráfico', 'Pauta Digital', 'Redes Sociales', 'Key Visual']
  }
];
