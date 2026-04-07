'use client';

import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Users, Clipboard, Brain, Image, DollarSign } from 'lucide-react';
import ImagePlaceholder from '@/components/ui/image-placeholder';

export default function ModuleTabs() {
  const modules = [
    {
      value: 'crm',
      icon: Users,
      label: 'CRM',
      title: 'Gestion de relaciones con pacientes',
      desc: 'Administra contactos, historial y comunicacion con pacientes en un solo lugar.',
      image: 'https://i.imgur.com/OleFApK.png',
      color: '#00BFB3',
      bgColor: 'rgba(0, 191, 179, 0.12)',
    },
    {
      value: 'registro',
      icon: Clipboard,
      label: 'Registro clinico',
      title: 'Registro clinico electronico',
      desc: 'Fichas clinicas digitales completas con historial medico integrado.',
      image: 'https://i.imgur.com/bKYE5td.png',
      color: '#3B82F6',
      bgColor: 'rgba(59, 130, 246, 0.12)',
    },
    {
      value: 'ia',
      icon: Brain,
      label: 'IA',
      title: 'Inteligencia artificial',
      desc: 'Asistente inteligente que agiliza diagnosticos y decisiones clinicas.',
      image: 'https://i.imgur.com/aRcHItX.png',
      color: '#8B5CF6',
      bgColor: 'rgba(139, 92, 246, 0.12)',
    },
    {
      value: 'imaging',
      icon: Image,
      label: 'Imagenologia',
      title: 'Gestion de imagenologia',
      desc: 'Almacena, organiza y visualiza estudios de imagen directamente en el sistema.',
      image: 'https://i.imgur.com/w4bkTW9.png',
      color: '#F59E0B',
      bgColor: 'rgba(245, 158, 11, 0.12)',
    },
    {
      value: 'finanzas',
      icon: DollarSign,
      label: 'Finanzas',
      title: 'Control financiero integral',
      desc: 'Facturacion, cobranzas y reportes financieros automatizados.',
      image: 'https://i.imgur.com/93BtlCy.png',
      color: '#10B981',
      bgColor: 'rgba(16, 185, 129, 0.12)',
    },
  ];

  return (
    <section className="section-gradient-teal py-24" id="paginas">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-14 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-[#CBD8DE]/60 bg-white/80 px-4 py-1.5 text-sm font-medium text-[#4A6572]">
            Solucion todo en uno
          </span>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-[#0A1F2E] md:text-5xl">
            Software optimizado para la facilidad del usuario
          </h2>
          <p className="mx-auto max-w-xl text-lg text-[#4A6572]">
            Todos los modulos de nuestro sistema integrados
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <Tabs defaultValue="crm" className="w-full">
            <TabsList className="mx-auto mb-8 grid w-full max-w-3xl grid-cols-5 rounded-2xl border border-white/80 bg-white/90 p-1.5 shadow-[0_14px_30px_rgba(15,23,42,0.06)]">
              {modules.map((mod) => (
                <TabsTrigger
                  key={mod.value}
                  value={mod.value}
                  className="rounded-xl text-[#4A6572] transition-all duration-300 data-[state=active]:bg-[#0A1F2E] data-[state=active]:text-white data-[state=active]:shadow-[0_4px_12px_rgba(10,31,46,0.2)] [&_svg]:data-[state=active]:text-white [&_svg]:text-[#4A6572]"
                >
                  <mod.icon className="h-4 w-4 transition-colors duration-300 md:mr-2" style={{ fill: 'none', stroke: 'currentColor' }} />
                  <span className="hidden md:inline">{mod.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {modules.map((mod) => (
              <TabsContent key={mod.value} value={mod.value}>
                <Card className="group overflow-hidden rounded-2xl border border-white/80 bg-white/90 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
                  <div className="relative grid min-h-[430px] items-center gap-8 overflow-hidden border border-[#E8F4FB]/70 bg-gradient-to-br from-[#F5FAFD] via-white to-[#F3FCFA] p-6 md:grid-cols-[0.9fr_1.1fr] md:p-10">
                    <div
                      className="pointer-events-none absolute -left-20 top-10 h-48 w-48 rounded-full blur-3xl transition-transform duration-700 group-hover:scale-125"
                      style={{ backgroundColor: mod.bgColor }}
                    />
                    <div className="relative z-10 text-center md:text-left">
                      <div
                        className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl shadow-[0_14px_30px_rgba(10,31,46,0.12)] transition-all duration-300 group-hover:-translate-y-1 group-hover:rotate-3 group-hover:scale-110 md:mx-0"
                        style={{ backgroundColor: mod.bgColor }}
                      >
                        <mod.icon className="h-7 w-7" style={{ color: mod.color }} strokeWidth={1.8} />
                      </div>

                      <h3 className="mb-3 text-2xl font-bold text-[#0A1F2E] md:text-3xl">
                        {mod.title}
                      </h3>
                      <p className="mx-auto max-w-md text-[#4A6572] md:mx-0">{mod.desc}</p>
                    </div>

                    <div className="relative z-10">
                      <ImagePlaceholder src={mod.image} label={mod.title} size="lg" className="h-72 md:h-80" />
                    </div>
                  </div>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}
