'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Mail, MessageCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useHeroTheme } from '@/lib/hero-theme';
import { contactLink, site } from '@/lib/site';
import { getPartnerType, partnerTypes, type PartnerTypeId } from '@/lib/partnership';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const partnerTypeIds = partnerTypes.map((type) => type.id) as [PartnerTypeId, ...PartnerTypeId[]];

const schema = z.object({
  partnerType: z.enum(partnerTypeIds, {
    required_error: 'Elige el tipo de partner que mejor te describe',
  }),
  fullName: z.string().trim().min(3, 'Ingresa tu nombre completo'),
  organization: z.string().trim().min(2, 'Ingresa tu empresa u organización'),
  email: z.string().trim().email('Ingresa un email válido'),
  phone: z.string().trim().min(8, 'Ingresa un teléfono de contacto válido'),
  region: z.string().trim().min(2, 'Indica tu ciudad o región'),
  qualifier: z.string().trim().min(3, 'Esta respuesta nos ayuda a preparar la reunión'),
  message: z.string().trim().max(600, 'Máximo 600 caracteres').optional().or(z.literal('')),
});

type PartnershipFormData = z.infer<typeof schema>;

/** Arma el mensaje que se abre ya redactado en WhatsApp. */
function buildMessage(data: PartnershipFormData): string {
  const type = getPartnerType(data.partnerType);

  const lines = [
    '*Nueva postulación — Programa de Partnership Zensya*',
    '',
    `*Tipo de partner:* ${type?.label ?? data.partnerType}`,
    `*Nombre:* ${data.fullName}`,
    `*Organización:* ${data.organization}`,
    `*Email:* ${data.email}`,
    `*Teléfono:* ${data.phone}`,
    `*Ciudad / región:* ${data.region}`,
    '',
    `*${type?.qualifier.label ?? 'Detalle'}*`,
    data.qualifier,
  ];

  if (data.message) {
    lines.push('', '*Mensaje:*', data.message);
  }

  return lines.join('\n');
}

export default function PartnershipForm() {
  const { toast } = useToast();
  const { heroTheme } = useHeroTheme();
  const dark = heroTheme === 'dark';
  const [sent, setSent] = useState(false);

  const form = useForm<PartnershipFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      partnerType: 'referidor',
      fullName: '',
      organization: '',
      email: '',
      phone: '',
      region: '',
      qualifier: '',
      message: '',
    },
  });

  const selectedType = getPartnerType(form.watch('partnerType'));

  const onSubmit = (data: PartnershipFormData) => {
    const message = buildMessage(data);
    const { href, channel } = contactLink(site.whatsapp.partnership, message, {
      email: site.email.partnership,
      subject: `Partnership Zensya — ${selectedType?.label ?? ''} — ${data.organization}`,
    });

    // Sin backend ni base de datos: el formulario sólo abre el canal de contacto
    // con el mensaje ya escrito.
    window.open(href, '_blank', 'noopener,noreferrer');

    setSent(true);
    toast({
      title: channel === 'whatsapp' ? 'Abriendo WhatsApp' : 'Abriendo tu correo',
      description:
        channel === 'whatsapp'
          ? 'Tu postulación quedó redactada. Solo presiona enviar en WhatsApp.'
          : 'Tu postulación quedó redactada en un correo. Solo presiona enviar.',
    });
  };

  return (
    <section className="relative overflow-hidden py-24" id="postular">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_40%_at_50%_0%,rgba(84,197,197,0.07),transparent)]" />

      <div className="container relative z-10 mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-12 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-[13px] font-medium text-primary">
            Postulación
          </span>
          <h2 className="mb-3 text-4xl font-bold tracking-tight md:text-5xl">
            Cuéntanos sobre{' '}
            <em className="font-serif italic text-primary">tu red</em>
          </h2>
          <p className="mx-auto max-w-xl text-lg text-muted-foreground">
            Completa el formulario y se abrirá WhatsApp con tu postulación ya redactada.
            Un solo paso: revisas y envías.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mx-auto max-w-3xl rounded-[2rem] p-8 md:p-10"
          style={{
            background: dark ? 'rgba(14,45,62,0.6)' : 'rgba(255,255,255,0.9)',
            border: dark ? '1px solid rgba(84,197,197,0.18)' : '1px solid rgba(15,23,42,0.08)',
            boxShadow: dark
              ? '0 0 60px rgba(84,197,197,0.06), 0 24px 80px rgba(4,14,28,0.4)'
              : '0 8px 48px rgba(15,23,42,0.08)',
          }}
        >
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 gap-6">
              {/* ── Selector de tipo de partner ───────────────────── */}
              <FormField
                control={form.control}
                name="partnerType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>¿Qué tipo de partner eres?</FormLabel>
                    <FormDescription>
                      Elige el perfil que mejor te describe. Adaptamos la conversación a eso.
                    </FormDescription>
                    <FormControl>
                      <div
                        role="radiogroup"
                        aria-label="Tipo de partner"
                        className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2"
                      >
                        {partnerTypes.map((type) => {
                          const active = field.value === type.id;
                          return (
                            <button
                              key={type.id}
                              type="button"
                              role="radio"
                              aria-checked={active}
                              onClick={() => {
                                field.onChange(type.id);
                                form.setValue('qualifier', '');
                                form.clearErrors('qualifier');
                              }}
                              className="flex items-start gap-3 rounded-2xl p-4 text-left transition-all duration-300 hover:-translate-y-0.5"
                              style={{
                                background: active
                                  ? 'rgba(84,197,197,0.12)'
                                  : dark
                                  ? 'rgba(255,255,255,0.03)'
                                  : 'rgba(84,197,197,0.04)',
                                border: active
                                  ? '1px solid rgba(84,197,197,0.55)'
                                  : dark
                                  ? '1px solid rgba(255,255,255,0.08)'
                                  : '1px solid rgba(15,23,42,0.08)',
                              }}
                            >
                              <span
                                className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full transition-all"
                                style={{
                                  background: active ? '#54C5C5' : 'transparent',
                                  border: active
                                    ? '1px solid #54C5C5'
                                    : '1px solid rgba(84,197,197,0.4)',
                                }}
                              >
                                {active && (
                                  <Check className="h-3 w-3" strokeWidth={3} style={{ color: '#071B2E' }} />
                                )}
                              </span>
                              <span>
                                <span className="block text-sm font-semibold">{type.label}</span>
                                <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                                  {type.audience}
                                </span>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nombre completo</FormLabel>
                      <FormControl>
                        <Input placeholder="Ana Pérez" className="h-12 rounded-xl" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="organization"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Empresa u organización</FormLabel>
                      <FormControl>
                        <Input placeholder="Consultora Salud Norte" className="h-12 rounded-xl" {...field} />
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
                          placeholder="ana@consultora.cl"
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
                  name="region"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel>Ciudad o región</FormLabel>
                      <FormControl>
                        <Input placeholder="Antofagasta, Región de Antofagasta" className="h-12 rounded-xl" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* ── Pregunta específica del perfil elegido ────────── */}
              <FormField
                control={form.control}
                name="qualifier"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{selectedType?.qualifier.label ?? 'Cuéntanos más'}</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={selectedType?.qualifier.placeholder}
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
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Algo más que debamos saber{' '}
                      <span className="font-normal text-muted-foreground">(opcional)</span>
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Plazos, clientes concretos que tienes en mente, dudas sobre el programa."
                        rows={4}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div>
                <button
                  type="submit"
                  className="group flex h-14 w-full items-center justify-center gap-2 rounded-full text-base font-semibold transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    background: '#54C5C5',
                    color: '#0A1F2E',
                    boxShadow: '0 0 32px rgba(84,197,197,0.30)',
                  }}
                >
                  {site.whatsapp.partnership ? (
                    <MessageCircle className="h-5 w-5" />
                  ) : (
                    <Mail className="h-5 w-5" />
                  )}
                  <span>
                    {site.whatsapp.partnership
                      ? 'Enviar postulación por WhatsApp'
                      : 'Enviar postulación por correo'}
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
                  {sent
                    ? '¿No se abrió la ventana? Revisa el bloqueador de pop-ups y vuelve a presionar el botón.'
                    : 'No guardamos tus datos en ningún servidor: el formulario sólo prepara el mensaje y lo abre en tu app.'}
                </p>
              </div>
            </form>
          </Form>
        </motion.div>
      </div>
    </section>
  );
}
