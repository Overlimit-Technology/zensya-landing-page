'use client';

import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Users, Clipboard, Brain, Image, DollarSign } from 'lucide-react';

export default function ModuleTabs() {
  const panelClass =
    'relative flex h-[400px] items-center justify-center border border-sky-100/70 bg-gradient-to-br from-sky-50 via-white to-sky-100';

  return (
    <section className="bg-gradient-to-b from-transparent via-sky-100/40 to-transparent py-20" id="paginas">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            Software optimizado para la facilidad del usuario
          </h2>
          <p className="text-lg text-slate-500">Todos los módulos de nuestro sistema</p>
        </motion.div>

        <Tabs defaultValue="crm" className="w-full">
          <TabsList className="mx-auto mb-8 grid w-full max-w-3xl grid-cols-5 rounded-2xl border border-white/80 bg-white/90 p-2 shadow-[0_14px_30px_rgba(15,23,42,0.06)]">
            <TabsTrigger value="crm" className="rounded-xl data-[state=active]:bg-sky-500 data-[state=active]:text-white">
              <Users className="h-4 w-4 md:mr-2" />
              <span className="hidden md:inline">CRM</span>
            </TabsTrigger>
            <TabsTrigger value="registro" className="rounded-xl data-[state=active]:bg-sky-500 data-[state=active]:text-white">
              <Clipboard className="h-4 w-4 md:mr-2" />
              <span className="hidden md:inline">Registro clínico</span>
            </TabsTrigger>
            <TabsTrigger value="ia" className="rounded-xl data-[state=active]:bg-sky-500 data-[state=active]:text-white">
              <Brain className="h-4 w-4 md:mr-2" />
              <span className="hidden md:inline">IA</span>
            </TabsTrigger>
            <TabsTrigger value="imaging" className="rounded-xl data-[state=active]:bg-sky-500 data-[state=active]:text-white">
              <Image className="h-4 w-4 md:mr-2" />
              <span className="hidden md:inline">Imagenología</span>
            </TabsTrigger>
            <TabsTrigger value="finanzas" className="rounded-xl data-[state=active]:bg-sky-500 data-[state=active]:text-white">
              <DollarSign className="h-4 w-4 md:mr-2" />
              <span className="hidden md:inline">Finanzas</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="crm">
            <Card className="overflow-hidden rounded-2xl border-white/80 bg-white/90 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
              <div className={panelClass}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-sky-500/85 backdrop-blur-sm">
                    <div className="ml-1 h-0 w-0 border-y-6 border-y-transparent border-l-8 border-l-white" />
                  </div>
                </div>
                <p className="absolute bottom-8 text-slate-500">Vista previa del módulo CRM</p>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="registro">
            <Card className="overflow-hidden rounded-2xl border-white/80 bg-white/90 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
              <div className={panelClass}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-sky-500/85 backdrop-blur-sm">
                    <div className="ml-1 h-0 w-0 border-y-6 border-y-transparent border-l-8 border-l-white" />
                  </div>
                </div>
                <p className="absolute bottom-8 text-slate-500">Vista previa del módulo Registro clínico</p>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="ia">
            <Card className="overflow-hidden rounded-2xl border-white/80 bg-white/90 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
              <div className={panelClass}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-sky-500/85 backdrop-blur-sm">
                    <div className="ml-1 h-0 w-0 border-y-6 border-y-transparent border-l-8 border-l-white" />
                  </div>
                </div>
                <p className="absolute bottom-8 text-slate-500">Vista previa del módulo IA</p>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="imaging">
            <Card className="overflow-hidden rounded-2xl border-white/80 bg-white/90 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
              <div className={panelClass}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-sky-500/85 backdrop-blur-sm">
                    <div className="ml-1 h-0 w-0 border-y-6 border-y-transparent border-l-8 border-l-white" />
                  </div>
                </div>
                <p className="absolute bottom-8 text-slate-500">Vista previa del módulo Imagenología</p>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="finanzas">
            <Card className="overflow-hidden rounded-2xl border-white/80 bg-white/90 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
              <div className={panelClass}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-sky-500/85 backdrop-blur-sm">
                    <div className="ml-1 h-0 w-0 border-y-6 border-y-transparent border-l-8 border-l-white" />
                  </div>
                </div>
                <p className="absolute bottom-8 text-slate-500">Vista previa del módulo Finanzas</p>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
