'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';
import {
  MessageSquare,
  Headphones,
  Rocket,
  ArrowUpRight,
  ShieldOff,
  MessageCircle,
  Mail,
} from 'lucide-react';
import { useHeroTheme } from '@/lib/hero-theme';
import { contactLink, site } from '@/lib/site';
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

const schema = z.object({
  firstName: z.string().trim().min(2, 'Ingresa tu nombre'),
  lastName: z.string().trim().min(2, 'Ingresa tu apellido'),
  phone: z.string().trim().min(8, 'Ingresa un teléfono válido'),
  email: z.string().trim().email('Ingresa un email válido'),
  clinicName: z.string().trim().optional().or(z.literal('')),
  staffSize: z.string().trim().optional().or(z.literal('')),
  message: z.string().trim().min(10, 'El mensaje debe tener al menos 10 caracteres'),
});

type ContactFormData = z.infer<typeof schema>;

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

/** Arma el mensaje que se abre ya redactado en WhatsApp. */
function buildMessage(data: ContactFormData): string {
  const lines = [
    '*Contacto desde zensya.cl*',
    '',
    `*Nombre:* ${data.firstName} ${data.lastName}`,
    `*Email:* ${data.email}`,
    `*Teléfono:* ${data.phone}`,
  ];

  if (data.clinicName) lines.push(`*Clínica:* ${data.clinicName}`);
  if (data.staffSize) lines.push(`*Tamaño del equipo:* ${data.staffSize}`);

  lines.push('', '*Mensaje:*', data.message);

  return lines.join('\n');
}

export default function Contact() {
  const { toast } = useToast();
  const { heroTheme } = useHeroTheme();
  const dark = heroTheme === 'dark';
  const [sent, setSent] = useState(false);
  const hasWhatsApp = Boolean(site.whatsapp.sales);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: '',
      lastName: '',
      phone: '',
      email: '',
      clinicName: '',
      staffSize: '',
      message: '',
    },
  });

  const onSubmit = (data: ContactFormData) => {
    const { href, channel } = contactLink(site.whatsapp.sales, buildMessage(data));

    // No hay backend ni base de datos: el formulario sólo prepara el mensaje
    // y lo abre en el canal de contacto correspondiente.
    window.open(href, '_blank', 'noopener,noreferrer');

    setSent(true);
    toast({
      title: channel === 'whatsapp' ? 'Abriendo WhatsApp' : 'Abriendo tu correo',
      description:
        channel === 'whatsapp'
          ? 'Tu mensaje quedó redactado. Solo presiona enviar en WhatsApp.'
          : 'Tu mensaje quedó redactado en un correo. Solo presiona enviar.',
    });
  };

  return (
    <section className="relative overflow-hidden py-24" id="contacto">
      {/* Resplandor teal suave */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_35%_at_50%_100%,rgba(84,197,197,0.06),transparent)]" />

      <div className="container relative z-10 mx-auto px-6">
        {/* Encabezado */}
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
            Escríbenos por <em className="serif-italic">WhatsApp</em>
          </h2>
          <p className="sec-intro mx-auto max-w-xl">
            Completa los datos y se abrirá WhatsApp con tu mensaje ya redactado. Un
            solo paso: revisas y envías.
          </p>
        </motion.div>

        {/* Contenedor */}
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
          {/* Panel izquierdo */}
          <div
            className="relative overflow-hidden p-10"
            style={{
              background: dark
                ? 'linear-gradient(160deg, #071B2E 0%, #0A1F2E 100%)'
                : 'linear-gradient(160deg, #E4F5F2 0%, #EEF8F6 60%, #F5FBFA 100%)',
            }}
          >
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: dark
                  ? 'radial-gradient(ellipse 70% 50% at 20% 10%, rgba(84,197,197,0.12), transparent)'
                  : 'radial-gradient(ellipse 70% 50% at 20% 10%, rgba(84,197,197,0.20), transparent)',
              }}
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: dark
                  ? 'radial-gradient(ellipse 50% 40% at 80% 90%, rgba(84,197,197,0.07), transparent)'
                  : 'radial-gradient(ellipse 50% 40% at 80% 90%, rgba(84,197,197,0.14), transparent)',
              }}
            />

            <div className="relative z-10">
              <p
                className="mb-2 text-xs font-bold uppercase tracking-[0.18em]"
                style={{ color: '#54C5C5' }}
              >
                Tu clínica merece la mejor gestión
              </p>
              <h3
                className="mb-8 text-2xl font-bold leading-snug"
                style={{ color: dark ? 'white' : '#0A1F2E' }}
              >
                Estamos aquí para ayudarte a dar el siguiente paso
              </h3>

              <div className="space-y-7">
                {infoCards.map((card) => (
                  <div key={card.title} className="flex gap-4">
                    <div
                      className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl"
                      style={{
                        background: dark ? 'rgba(84,197,197,0.12)' : 'rgba(84,197,197,0.16)',
                        border: dark
                          ? '1px solid rgba(84,197,197,0.22)'
                          : '1px solid rgba(84,197,197,0.30)',
                      }}
                    >
                      <card.icon
                        className="h-[18px] w-[18px]"
                        style={{ color: dark ? '#7FD8D8' : '#2A9090' }}
                      />
                    </div>
                    <div>
                      <h4
                        className="mb-0.5 text-sm font-semibold"
                        style={{ color: dark ? 'white' : '#0A1F2E' }}
                      >
                        {card.title}
                      </h4>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: dark ? 'rgba(255,255,255,0.5)' : '#4A6572' }}
                      >
                        {card.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Sellos — describen lo que realmente pasa con el formulario */}
              <div className="mt-10 flex flex-wrap gap-3">
                {[
                  { icon: ShieldOff, text: 'No guardamos tus datos' },
                  {
                    icon: hasWhatsApp ? MessageCircle : Mail,
                    text: hasWhatsApp ? 'Conversación directa' : 'Respuesta por correo',
                  },
                ].map((badge) => (
                  <div
                    key={badge.text}
                    className="flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium"
                    style={{
                      background: dark ? 'rgba(84,197,197,0.10)' : 'rgba(84,197,197,0.14)',
                      border: dark
                        ? '1px solid rgba(84,197,197,0.20)'
                        : '1px solid rgba(84,197,197,0.28)',
                      color: dark ? '#7FD8D8' : '#2A9090',
                    }}
                  >
                    <badge.icon className="h-3.5 w-3.5" />
                    {badge.text}
                  </div>
                ))}
              </div>

              {/* Contacto directo, sin pasar por el formulario */}
              <div className="mt-8 space-y-2 text-sm">
                <a
                  href={`mailto:${site.email.general}`}
                  className="block font-medium transition-colors hover:text-[#54C5C5]"
                  style={{ color: dark ? 'rgba(255,255,255,0.6)' : '#4A6572' }}
                >
                  {site.email.general}
                </a>
                {site.phone.display && (
                  <a
                    href={`tel:${site.phone.e164}`}
                    className="block font-medium transition-colors hover:text-[#54C5C5]"
                    style={{ color: dark ? 'rgba(255,255,255,0.6)' : '#4A6572' }}
                  >
                    {site.phone.display}
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Panel del formulario */}
          <div
            className="p-10"
            style={{ background: dark ? 'rgba(10,31,46,0.97)' : 'rgba(255,255,255,0.97)' }}
          >
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="grid grid-cols-1 gap-5 md:grid-cols-2"
              >
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nombre</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Ana"
                          autoComplete="given-name"
                          className="h-12 rounded-xl"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Apellido</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Pérez"
                          autoComplete="family-name"
                          className="h-12 rounded-xl"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Teléfono</FormLabel>
                      <FormControl>
                        <Input
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          placeholder="+56 9 1234 5678"
                          className="h-12 rounded-xl"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          placeholder="clinica@correo.com"
                          className="h-12 rounded-xl"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="clinicName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Clínica{' '}
                        <span className="font-normal text-muted-foreground">(opcional)</span>
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="Clínica Norte" className="h-12 rounded-xl" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="staffSize"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Tamaño del equipo{' '}
                        <span className="font-normal text-muted-foreground">(opcional)</span>
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="5 usuarios" className="h-12 rounded-xl" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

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

                <div className="md:col-span-2">
                  <button
                    type="submit"
                    className="group flex h-14 w-full items-center justify-center gap-2 rounded-full text-base font-semibold transition-all duration-300 hover:-translate-y-0.5"
                    style={{
                      background: '#54C5C5',
                      color: '#0A1F2E',
                      boxShadow: '0 0 32px rgba(84,197,197,0.30)',
                    }}
                  >
                    {hasWhatsApp ? (
                      <MessageCircle className="h-5 w-5" />
                    ) : (
                      <Mail className="h-5 w-5" />
                    )}
                    <span>
                      {hasWhatsApp ? 'Enviar por WhatsApp' : 'Enviar por correo'}
                    </span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
                    {sent
                      ? '¿No se abrió la ventana? Revisa el bloqueador de pop-ups y vuelve a presionar el botón.'
                      : 'Tus datos no se envían a ningún servidor: el formulario sólo prepara el mensaje y lo abre en tu app.'}
                  </p>
                </div>
              </form>
            </Form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
