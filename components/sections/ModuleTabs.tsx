'use client';

import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Users, Clipboard, Brain, Image, DollarSign } from 'lucide-react';

export default function ModuleTabs() {
  const modules = [
    {
      value: 'crm',
      icon: Users,
      label: 'CRM',
      title: 'Gestion de relaciones con pacientes',
      desc: 'Administra contactos, historial y comunicacion con pacientes en un solo lugar.',
    },
    {
      value: 'registro',
      icon: Clipboard,
      label: 'Registro clinico',
      title: 'Registro clinico electronico',
      desc: 'Fichas clinicas digitales completas con historial medico integrado.',
    },
    {
      value: 'ia',
      icon: Brain,
      label: 'IA',
      title: 'Inteligencia artificial',
      desc: 'Asistente inteligente que agiliza diagnosticos y decisiones clinicas.',
    },
    {
      value: 'imaging',
      icon: Image,
      label: 'Imagenologia',
      title: 'Gestion de imagenologia',
      desc: 'Almacena, organiza y visualiza estudios de imagen directamente en el sistema.',
    },
    {
      value: 'finanzas',
      icon: DollarSign,
      label: 'Finanzas',
      title: 'Control financiero integral',
      desc: 'Facturacion, cobranzas y reportes financieros automatizados.',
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
                <Card className="overflow-hidden rounded-2xl border border-white/80 bg-white/90 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
                  <div className="relative flex min-h-[400px] flex-col items-center justify-center border border-[#E8F4FB]/70 bg-gradient-to-br from-[#F5FAFD] via-white to-[#F3FCFA] p-12">
                    {/* Play button */}
                    <div className="mb-8 flex h-20 w-20 cursor-pointer items-center justify-center rounded-full bg-[#0A1F2E]/85 shadow-[0_16px_40px_rgba(10,31,46,0.3)] backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-[#0A1F2E]">
                      <div className="ml-1 h-0 w-0 border-y-[10px] border-y-transparent border-l-[16px] border-l-white" />
                    </div>

                    <h3 className="mb-3 text-center text-2xl font-bold text-[#0A1F2E]">
                      {mod.title}
                    </h3>
                    <p className="max-w-md text-center text-[#4A6572]">{mod.desc}</p>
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
