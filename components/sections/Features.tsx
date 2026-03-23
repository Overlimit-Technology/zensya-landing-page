'use client';

import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import {
  ChartBar as BarChart3,
  Calendar,
  Users,
  CircleUser as UserCircle,
  LayoutGrid as Layout,
} from 'lucide-react';

export default function Features() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  };

  const panelClass =
    'flex h-96 items-center justify-center rounded-xl border border-sky-100/70 bg-gradient-to-br from-sky-50 via-white to-sky-100';

  return (
    <section className="py-20" id="caracteristicas">
      <div className="container mx-auto px-6">
        <motion.div {...fadeIn} className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">Todo en una solución</h2>
          <p className="text-lg text-slate-500">Todos los módulos de nuestro sistema</p>
        </motion.div>

        <motion.div {...fadeIn}>
          <Tabs defaultValue="stats" className="w-full">
            <TabsList className="mb-8 grid w-full max-w-4xl grid-cols-5 rounded-2xl border border-white/80 bg-white/90 p-2 shadow-[0_14px_30px_rgba(15,23,42,0.06)] mx-auto">
              <TabsTrigger value="stats" className="rounded-xl data-[state=active]:bg-sky-500 data-[state=active]:text-white">
                <BarChart3 className="mr-2 h-4 w-4" />
                Estadísticas
              </TabsTrigger>
              <TabsTrigger value="appointments" className="rounded-xl data-[state=active]:bg-sky-500 data-[state=active]:text-white">
                <Calendar className="mr-2 h-4 w-4" />
                Citas
              </TabsTrigger>
              <TabsTrigger value="team" className="rounded-xl data-[state=active]:bg-sky-500 data-[state=active]:text-white">
                <Users className="mr-2 h-4 w-4" />
                Equipo
              </TabsTrigger>
              <TabsTrigger value="patients" className="rounded-xl data-[state=active]:bg-sky-500 data-[state=active]:text-white">
                <UserCircle className="mr-2 h-4 w-4" />
                Pacientes
              </TabsTrigger>
              <TabsTrigger value="panels" className="rounded-xl data-[state=active]:bg-sky-500 data-[state=active]:text-white">
                <Layout className="mr-2 h-4 w-4" />
                Paneles
              </TabsTrigger>
            </TabsList>

            <TabsContent value="stats">
              <Card className="rounded-2xl border-white/80 bg-white/90 p-8 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
                <div className={panelClass}>
                  <div className="text-center">
                    <BarChart3 className="mx-auto mb-4 h-16 w-16 text-sky-500" />
                    <h3 className="mb-2 text-2xl font-bold text-slate-900">Dashboard de Estadísticas</h3>
                    <p className="text-slate-500">Visualiza todas tus métricas en tiempo real</p>
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="appointments">
              <Card className="rounded-2xl border-white/80 bg-white/90 p-8 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
                <div className={panelClass}>
                  <div className="text-center">
                    <Calendar className="mx-auto mb-4 h-16 w-16 text-sky-500" />
                    <h3 className="mb-2 text-2xl font-bold text-slate-900">Gestión de Citas</h3>
                    <p className="text-slate-500">Administra todas las citas de tu clínica</p>
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="team">
              <Card className="rounded-2xl border-white/80 bg-white/90 p-8 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
                <div className={panelClass}>
                  <div className="text-center">
                    <Users className="mx-auto mb-4 h-16 w-16 text-sky-500" />
                    <h3 className="mb-2 text-2xl font-bold text-slate-900">Gestión de Equipo</h3>
                    <p className="text-slate-500">Administra tu equipo médico eficientemente</p>
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="patients">
              <Card className="rounded-2xl border-white/80 bg-white/90 p-8 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
                <div className={panelClass}>
                  <div className="text-center">
                    <UserCircle className="mx-auto mb-4 h-16 w-16 text-sky-500" />
                    <h3 className="mb-2 text-2xl font-bold text-slate-900">Base de Pacientes</h3>
                    <p className="text-slate-500">Gestiona todos los registros de pacientes</p>
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="panels">
              <Card className="rounded-2xl border-white/80 bg-white/90 p-8 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
                <div className={panelClass}>
                  <div className="text-center">
                    <Layout className="mx-auto mb-4 h-16 w-16 text-sky-500" />
                    <h3 className="mb-2 text-2xl font-bold text-slate-900">Paneles Personalizados</h3>
                    <p className="text-slate-500">Crea dashboards adaptados a tus necesidades</p>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}
