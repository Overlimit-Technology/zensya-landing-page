'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';
import { SelectedPlan, BillingCycle } from '@/lib/plans';
import { MessageSquare, Headphones, Rocket, ArrowUpRight, Loader2, Shield, Clock } from 'lucide-react';
import { useHeroTheme } from '@/lib/hero-theme';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

const schema = z.object({
  requestType: z.enum(['contact', 'plan']).default('contact'),
  firstName: z.string().min(2, 'Ingresa tu nombre'),
  lastName: z.string().min(2, 'Ingresa tu apellido'),
  phone: z.string().min(6, 'Ingresa un teléfono válido'),
  email: z.string().email('Ingresa un email válido'),
  clinicName: z.string().optional(),
  staffSize: z.string().optional(),
  selectedPlan: z.string().optional(),
  billingCycle: z.enum(['monthly', 'annual']).optional(),
  message: z.string().min(10, 'El mensaje debe tener al menos 10 caracteres'),
  hp: z.string().optional(),
});

type ContactFormData = z.infer<typeof schema>;

type ContactApiResponse = {
  success: boolean;
  message: string;
  requestId?: string;
  storage?: 'supabase' | 'fallback';
};

const infoCards = [
  {
    icon: MessageSquare,
    title: 'Hablemos de tu clínica',
    desc: 'Cuéntanos qué necesitas y te ayudamos a encontrar el plan correcto para tu equipo.',
  },
  {
    icon: Headphones,
    title: 'Acompañamiento',
    desc: 'Podemos orientarte según el tamaño de tu operación y los módulos que necesites.',
  },
  {
    icon: Rocket,
    title: 'Implementación',
    desc: 'Te acompañamos en la puesta en marcha para que empieces sin fricción.',
  },
];

export default function Contact() {
  const { toast } = useToast();
  const { heroTheme } = useHeroTheme();
  const dark = heroTheme === 'dark';
  const [selectedPlan, setSelectedPlan] = useState<SelectedPlan | null>(null);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      requestType: 'contact',
      firstName: '',
      lastName: '',
      phone: '',
      email: '',
      clinicName: '',
      staffSize: '',
      message: '',
      hp: '',
    },
  });

  const isSubmitting = form.formState.isSubmitting;

  useEffect(() => {
    const handlePlanSelected = (event: Event) => {
      const plan = (event as CustomEvent<SelectedPlan>).detail;
      setSelectedPlan(plan);
      form.setValue('requestType', 'plan');
      form.setValue('selectedPlan', plan.id);
      form.setValue('billingCycle', plan.billingCycle as 'monthly' | 'annual');
      form.setValue(
        'message',
        form.getValues('message') ||
          `Hola, quiero contratar el plan ${plan.name} con facturación ${plan.billingCycle === 'monthly' ? 'mensual' : 'anual'}.`
      );
    };

    window.addEventListener('plan:selected', handlePlanSelected);
    return () => window.removeEventListener('plan:selected', handlePlanSelected);
  }, [form]);

  const onSubmit = async (data: ContactFormData) => {
    if (data.hp) return;

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = (await response.json()) as ContactApiResponse;

      if (!response.ok) throw new Error(result.message || 'Error al enviar');

      toast({
        title: data.requestType === 'plan' ? 'Solicitud creada' : 'Mensaje enviado',
        description:
          data.requestType === 'plan'
            ? `${result.message} ID: ${result.requestId ?? 'pending'}`
            : result.message,
      });

      form.reset();
      setSelectedPlan(null);
    } catch (error) {
      toast({
        title: 'Error al enviar',
        description:
          error instanceof Error ? error.message : 'Intenta de nuevo en un momento.',
        variant: 'destructive',
      });
    }
  };

  return (
    <section className="relative overflow-hidden py-24" id="contacto">
      {/* Soft teal glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_35%_at_50%_100%,rgba(84,197,197,0.06),transparent)]" />

      <div className="container relative z-10 mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="sec-head mb-14"
        >
          <div className="eyebrow">
            <span className="dot" />
            Contacto y ventas
          </div>
          <h2 className="sec-title">
            Pide tu plan o{' '}
            <em className="serif-italic">escríbenos</em>
          </h2>
          <p className="sec-intro mx-auto max-w-xl">
            Cuéntanos sobre tu clínica y te ayudaremos a encontrar la mejor solución para digitalizar tu gestión.
          </p>
        </motion.div>

        {/* Card container */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="overflow-hidden rounded-[2rem] md:grid md:grid-cols-[0.85fr_1.4fr]"
          style={{
            border: dark ? '1px solid rgba(84,197,197,0.18)' : '1px solid rgba(15,23,42,0.08)',
            boxShadow: dark
              ? '0 0 60px rgba(84,197,197,0.06), 0 24px 80px rgba(4,14,28,0.4)'
              : '0 8px 48px rgba(15,23,42,0.08)',
          }}
        >
          {/* Left info panel — dark in dark mode, teal-light in light mode */}
          <div
            className="relative overflow-hidden p-10"
            style={{
              background: dark
                ? 'linear-gradient(160deg, #071B2E 0%, #0A1F2E 100%)'
                : 'linear-gradient(160deg, #E4F5F2 0%, #EEF8F6 60%, #F5FBFA 100%)',
            }}
          >
            {/* Decorative glows */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{ background: dark
                ? 'radial-gradient(ellipse 70% 50% at 20% 10%, rgba(84,197,197,0.12), transparent)'
                : 'radial-gradient(ellipse 70% 50% at 20% 10%, rgba(84,197,197,0.20), transparent)' }}
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{ background: dark
                ? 'radial-gradient(ellipse 50% 40% at 80% 90%, rgba(84,197,197,0.07), transparent)'
                : 'radial-gradient(ellipse 50% 40% at 80% 90%, rgba(84,197,197,0.14), transparent)' }}
            />

            <div className="relative z-10">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em]" style={{ color: '#54C5C5' }}>
                Tu clínica merece la mejor gestión
              </p>
              <h3
                className="mb-8 text-2xl font-bold leading-snug"
                style={{ color: dark ? 'white' : '#0A1F2E' }}
              >
                Estamos aquí para ayudarte a dar el siguiente paso
              </h3>

              {/* Info cards */}
              <div className="space-y-7">
                {infoCards.map((card) => (
                  <div key={card.title} className="flex gap-4">
                    <div
                      className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl"
                      style={{
                        background: dark ? 'rgba(84,197,197,0.12)' : 'rgba(84,197,197,0.16)',
                        border: dark ? '1px solid rgba(84,197,197,0.22)' : '1px solid rgba(84,197,197,0.30)',
                      }}
                    >
                      <card.icon className="h-4.5 w-4.5" style={{ color: dark ? '#7FD8D8' : '#2A9090' }} />
                    </div>
                    <div>
                      <h4
                        className="mb-0.5 text-sm font-semibold"
                        style={{ color: dark ? 'white' : '#0A1F2E' }}
                      >
                        {card.title}
                      </h4>
                      <p className="text-sm leading-relaxed" style={{ color: dark ? 'rgba(255,255,255,0.5)' : '#4A6572' }}>
                        {card.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Trust badges */}
              <div className="mt-10 flex flex-wrap gap-3">
                <div
                  className="flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium"
                  style={{
                    background: dark ? 'rgba(84,197,197,0.10)' : 'rgba(84,197,197,0.14)',
                    border: dark ? '1px solid rgba(84,197,197,0.20)' : '1px solid rgba(84,197,197,0.28)',
                    color: dark ? '#7FD8D8' : '#2A9090',
                  }}
                >
                  <Shield className="h-3.5 w-3.5" />
                  Datos cifrados
                </div>
                <div
                  className="flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium"
                  style={{
                    background: dark ? 'rgba(84,197,197,0.10)' : 'rgba(84,197,197,0.14)',
                    border: dark ? '1px solid rgba(84,197,197,0.20)' : '1px solid rgba(84,197,197,0.28)',
                    color: dark ? '#7FD8D8' : '#2A9090',
                  }}
                >
                  <Clock className="h-3.5 w-3.5" />
                  Respuesta en 24h
                </div>
              </div>
            </div>
          </div>

          {/* Right form panel */}
          <div
            className="p-10"
            style={{
              background: dark ? 'rgba(10,31,46,0.97)' : 'rgba(255,255,255,0.97)',
            }}
          >
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="grid grid-cols-1 gap-5 md:grid-cols-2"
              >
                {/* Tipo de solicitud */}
                <div
                  className="rounded-2xl p-5 md:col-span-2"
                  style={{
                    background: dark ? 'rgba(84,197,197,0.07)' : 'rgba(84,197,197,0.06)',
                    border: dark ? '1px solid rgba(84,197,197,0.20)' : '1px solid rgba(84,197,197,0.18)',
                  }}
                >
                  <p className="text-xs font-bold uppercase tracking-[0.18em]" style={{ color: '#54C5C5' }}>
                    Tipo de solicitud
                  </p>
                  <p className="mt-2 text-base font-semibold text-foreground">
                    {selectedPlan
                      ? `Plan ${selectedPlan.name} · ${selectedPlan.billingCycle === 'monthly' ? 'Mensual' : 'Anual'} · USD $${selectedPlan.price}`
                      : 'Contacto general'}
                  </p>
                </div>

                {/* Nombre */}
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nombre</FormLabel>
                      <FormControl>
                        <Input placeholder="Ana" className="h-12 rounded-xl" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Apellido */}
                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Apellido</FormLabel>
                      <FormControl>
                        <Input placeholder="Pérez" className="h-12 rounded-xl" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Teléfono */}
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Teléfono</FormLabel>
                      <FormControl>
                        <Input type="tel" placeholder="+56 9 1234 5678" className="h-12 rounded-xl" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Email */}
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="clinica@correo.com" className="h-12 rounded-xl" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Clínica */}
                <FormField
                  control={form.control}
                  name="clinicName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Clínica <span className="text-muted-foreground font-normal">(opcional)</span></FormLabel>
                      <FormControl>
                        <Input placeholder="Clínica Norte" className="h-12 rounded-xl" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Tamaño equipo */}
                <FormField
                  control={form.control}
                  name="staffSize"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tamaño del equipo <span className="text-muted-foreground font-normal">(opcional)</span></FormLabel>
                      <FormControl>
                        <Input placeholder="5 usuarios" className="h-12 rounded-xl" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Mensaje */}
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel>Mensaje</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Cuéntanos qué plan quieres, cuándo quieres partir y si necesitas demo."
                          rows={5}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Honeypot */}
                <div
                  style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}
                  aria-hidden="true"
                >
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    {...form.register('hp')}
                  />
                </div>

                {/* Submit */}
                <div className="md:col-span-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group flex h-14 w-full items-center justify-center gap-2 rounded-full text-base font-semibold transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-60"
                    style={{
                      background: '#54C5C5',
                      color: '#0A1F2E',
                      boxShadow: '0 0 32px rgba(84,197,197,0.30)',
                    }}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Guardando solicitud...
                      </>
                    ) : (
                      <>
                        <span>{selectedPlan ? 'Solicitar plan' : 'Enviar mensaje'}</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </Form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
