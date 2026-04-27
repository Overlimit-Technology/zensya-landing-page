'use client';

import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';
import { BillingCycle, SelectedPlan } from '@/lib/plans';
import { MessageSquare, Headphones, Rocket, Plus, ArrowUpRight } from 'lucide-react';

type ContactFormData = {
  requestType: 'contact' | 'plan';
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  clinicName: string;
  staffSize: string;
  selectedPlan?: SelectedPlan['id'];
  billingCycle?: BillingCycle;
  message: string;
};

type ContactApiResponse = {
  success: boolean;
  message: string;
  requestId?: string;
  status?: string;
  storage?: 'supabase' | 'fallback';
};

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<SelectedPlan | null>(null);
  const [formData, setFormData] = useState<ContactFormData>({
    requestType: 'contact',
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    clinicName: '',
    staffSize: '',
    selectedPlan: undefined,
    billingCycle: undefined,
    message: '',
  });

  useEffect(() => {
    const handlePlanSelected = (event: Event) => {
      const customEvent = event as CustomEvent<SelectedPlan>;
      const plan = customEvent.detail;

      setSelectedPlan(plan);
      setFormData((current) => ({
        ...current,
        requestType: 'plan',
        selectedPlan: plan.id,
        billingCycle: plan.billingCycle,
        message:
          current.message ||
          `Hola, quiero contratar el plan ${plan.name} con facturacion ${plan.billingCycle}.`,
      }));
    };

    window.addEventListener('plan:selected', handlePlanSelected);

    return () => {
      window.removeEventListener('plan:selected', handlePlanSelected);
    };
  }, []);

  const handleChange =
    (field: keyof ContactFormData) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData((current) => ({
        ...current,
        [field]: event.target.value,
      }));
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = (await response.json()) as ContactApiResponse;

      if (!response.ok) {
        throw new Error(result.message || 'Failed to send message');
      }

      toast({
        title: formData.requestType === 'plan' ? 'Solicitud creada' : 'Mensaje enviado',
        description:
          formData.requestType === 'plan'
            ? `${result.message} ID: ${result.requestId ?? 'pending'}`
            : result.message,
      });

      setFormData({
        requestType: 'contact',
        firstName: '',
        lastName: '',
        phone: '',
        email: '',
        clinicName: '',
        staffSize: '',
        selectedPlan: undefined,
        billingCycle: undefined,
        message: '',
      });
      setSelectedPlan(null);
    } catch (error) {
      toast({
        title: 'Submission failed',
        description:
          error instanceof Error ? error.message : 'Please try again in a moment.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const infoCards = [
    {
      icon: MessageSquare,
      title: 'Hablemos de tu clínica',
      desc: 'Cuentanos que necesitas y te ayudamos a encontrar el plan correcto para tu equipo.',
    },
    {
      icon: Headphones,
      title: 'Acompanamiento',
      desc: 'Podemos orientarte segun el tamano de tu operación y los modulos que necesites.',
    },
    {
      icon: Rocket,
      title: 'Implementacion',
      desc: 'Te acompanamos en la puesta en marcha para que empieces sin friccion.',
    },
  ];

  const inputClass =
    'h-14 w-full rounded-2xl border border-[#CBD8DE]/50 bg-[#F5FAFD] px-5 text-[#0A1F2E] outline-none transition-all duration-300 focus:border-[#54C5C5]/50 focus:bg-white focus:shadow-[0_0_0_3px_rgba(84,197,197,0.08)]';

  return (
    <section className="py-24" id="contacto">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-14 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-[#54C5C5]/20 bg-[#54C5C5]/5 px-4 py-1.5 text-[13px] font-medium text-[#54C5C5]">
            Contacto y ventas
          </span>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-[#0A1F2E] md:text-5xl">
            Pide tu plan o escribenos
          </h2>
          <p className="mx-auto max-w-xl text-lg text-[#4A6572]">
            Guardamos la solicitud del usuario y dejamos el registro listo para que conectes tu
            pasarela despues.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="grid gap-10 rounded-[2rem] border border-white/80 bg-white/85 p-8 shadow-[0_8px_48px_rgba(15,23,42,0.06)] backdrop-blur-lg md:grid-cols-[0.9fr_1.4fr] md:p-14"
        >
          {/* Info side */}
          <div className="space-y-8">
            {infoCards.map((card, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[rgba(84,197,197,0.1)]">
                  <card.icon className="h-5 w-5 text-[#54C5C5]" />
                </div>
                <div>
                  <h4 className="mb-1 text-lg font-semibold text-[#0A1F2E]">{card.title}</h4>
                  <p className="text-sm leading-relaxed text-[#4A6572]">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form side */}
          <form className="grid grid-cols-1 gap-5 md:grid-cols-2" onSubmit={handleSubmit}>
            <div className="rounded-2xl border border-[#54C5C5]/20 bg-[rgba(84,197,197,0.05)] p-5 text-[#4A6572] md:col-span-2">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#54C5C5]">
                Tipo de solicitud
              </p>
              <p className="mt-2 text-base font-semibold text-[#0A1F2E]">
                {selectedPlan
                  ? `Plan ${selectedPlan.name} - ${selectedPlan.billingCycle} - $${selectedPlan.price}`
                  : 'Contacto general'}
              </p>
            </div>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[#4A6572]">Nombre</span>
              <input
                type="text"
                value={formData.firstName}
                onChange={handleChange('firstName')}
                placeholder="Ana"
                required
                className={inputClass}
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[#4A6572]">Apellido</span>
              <input
                type="text"
                value={formData.lastName}
                onChange={handleChange('lastName')}
                placeholder="Perez"
                required
                className={inputClass}
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[#4A6572]">Telefono</span>
              <input
                type="tel"
                value={formData.phone}
                onChange={handleChange('phone')}
                placeholder="+56 9 1234 5678"
                required
                className={inputClass}
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[#4A6572]">Email</span>
              <input
                type="email"
                value={formData.email}
                onChange={handleChange('email')}
                placeholder="clinica@correo.com"
                required
                className={inputClass}
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[#4A6572]">Clinica</span>
              <input
                type="text"
                value={formData.clinicName}
                onChange={handleChange('clinicName')}
                placeholder="Clinica Norte"
                className={inputClass}
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[#4A6572]">Tamano del equipo</span>
              <input
                type="text"
                value={formData.staffSize}
                onChange={handleChange('staffSize')}
                placeholder="5 usuarios"
                className={inputClass}
              />
            </label>

            <label className="block md:col-span-2">
              <span className="mb-2 block text-sm font-medium text-[#4A6572]">Mensaje</span>
              <textarea
                value={formData.message}
                onChange={handleChange('message')}
                placeholder="Cuentanos que plan quieres, cuando quieres partir y si necesitas demo."
                rows={5}
                required
                className="w-full rounded-2xl border border-[#CBD8DE]/50 bg-[#F5FAFD] px-5 py-4 text-[#0A1F2E] outline-none transition-all duration-300 focus:border-[#54C5C5]/50 focus:bg-white focus:shadow-[0_0_0_3px_rgba(84,197,197,0.08)]"
              />
            </label>

            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="group relative inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-[#0A1F2E] text-base font-semibold text-white shadow-[0_18px_40px_rgba(10,31,46,0.18)] transition-all duration-300 hover:bg-[#0F2B3D] hover:shadow-[0_22px_50px_rgba(10,31,46,0.25)] disabled:opacity-60"
              >
                <span>
                  {isSubmitting
                    ? 'Guardando solicitud...'
                    : selectedPlan
                      ? 'Solicitar plan'
                      : 'Enviar mensaje'}
                </span>
                {!isSubmitting && (
                  <span className="relative h-5 w-5 overflow-hidden">
                    <Plus className="absolute inset-0 h-5 w-5 transition-all duration-300 ease-out group-hover:-translate-y-full group-hover:opacity-0" />
                    <ArrowUpRight className="absolute inset-0 h-5 w-5 translate-y-full opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100" />
                  </span>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
