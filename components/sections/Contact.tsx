'use client';

import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { BillingCycle, SelectedPlan } from '@/lib/plans';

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

  return (
    <section className="py-20" id="contacto">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <div className="mb-6 inline-flex rounded-full border border-slate-200 bg-white/80 px-5 py-2 text-sm text-slate-500 shadow-sm">
            Contacto y ventas
          </div>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-slate-950 md:text-6xl">
            Pide tu plan o escribenos
          </h2>
          <p className="text-xl text-slate-500">
            Guardamos la solicitud del usuario y dejamos el registro listo para que conectes tu
            pasarela despues.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid gap-10 rounded-[2rem] border border-white/80 bg-white/90 p-8 shadow-[0_30px_80px_rgba(15,23,42,0.08)] backdrop-blur-sm md:grid-cols-[0.9fr_1.4fr] md:p-14"
        >
          <div className="space-y-8">
            <div>
              <h3 className="mb-3 text-3xl font-semibold text-slate-900">Hablemos de tu clinica</h3>
              <p className="max-w-sm text-lg leading-8 text-slate-500">
                Cuéntanos qué necesitas y te ayudamos a encontrar el plan correcto para tu equipo.
              </p>
            </div>

            <div>
              <h4 className="mb-2 text-2xl font-semibold text-slate-900">Acompanamiento</h4>
              <p className="text-lg leading-8 text-slate-500">
                Podemos orientarte segun el tamaño de tu operación y los módulos que necesites.
              </p>
            </div>

            <div>
              <h4 className="mb-2 text-2xl font-semibold text-slate-900">Implementacion</h4>
              <p className="text-lg text-slate-500">
                Te acompañamos en la puesta en marcha para que empieces sin fricción.
              </p>
            </div>

            <div>
              <h4 className="mb-2 text-2xl font-semibold text-slate-900">Soporte</h4>
              <p className="text-lg text-slate-500">
                Seguimos contigo después de contratar para resolver dudas y optimizar el uso.
              </p>
            </div>
          </div>

          <form className="grid grid-cols-1 gap-5 md:grid-cols-2" onSubmit={handleSubmit}>
            <div className="rounded-[1.5rem] border border-sky-100 bg-sky-50/80 p-5 text-slate-700 md:col-span-2">
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-sky-700">
                Tipo de solicitud
              </p>
              <p className="mt-2 text-lg font-semibold text-slate-900">
                {selectedPlan
                  ? `Plan ${selectedPlan.name} - ${selectedPlan.billingCycle} - $${selectedPlan.price}`
                  : 'Contacto general'}
              </p>
            </div>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-500">Nombre</span>
              <input
                type="text"
                value={formData.firstName}
                onChange={handleChange('firstName')}
                placeholder="Ana"
                required
                className="h-14 w-full rounded-2xl border border-slate-100 bg-[#f2f0ea] px-5 text-slate-900 outline-none transition focus:border-sky-200 focus:bg-white"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-500">Apellido</span>
              <input
                type="text"
                value={formData.lastName}
                onChange={handleChange('lastName')}
                placeholder="Perez"
                required
                className="h-14 w-full rounded-2xl border border-slate-100 bg-[#f2f0ea] px-5 text-slate-900 outline-none transition focus:border-sky-200 focus:bg-white"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-500">Telefono</span>
              <input
                type="tel"
                value={formData.phone}
                onChange={handleChange('phone')}
                placeholder="+56 9 1234 5678"
                required
                className="h-14 w-full rounded-2xl border border-slate-100 bg-[#f2f0ea] px-5 text-slate-900 outline-none transition focus:border-sky-200 focus:bg-white"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-500">Email</span>
              <input
                type="email"
                value={formData.email}
                onChange={handleChange('email')}
                placeholder="clinica@correo.com"
                required
                className="h-14 w-full rounded-2xl border border-slate-100 bg-[#f2f0ea] px-5 text-slate-900 outline-none transition focus:border-sky-200 focus:bg-white"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-500">Clinica</span>
              <input
                type="text"
                value={formData.clinicName}
                onChange={handleChange('clinicName')}
                placeholder="Clinica Norte"
                className="h-14 w-full rounded-2xl border border-slate-100 bg-[#f2f0ea] px-5 text-slate-900 outline-none transition focus:border-sky-200 focus:bg-white"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-500">Tamano del equipo</span>
              <input
                type="text"
                value={formData.staffSize}
                onChange={handleChange('staffSize')}
                placeholder="5 usuarios"
                className="h-14 w-full rounded-2xl border border-slate-100 bg-[#f2f0ea] px-5 text-slate-900 outline-none transition focus:border-sky-200 focus:bg-white"
              />
            </label>

            <label className="block md:col-span-2">
              <span className="mb-2 block text-sm font-medium text-slate-500">Mensaje</span>
              <textarea
                value={formData.message}
                onChange={handleChange('message')}
                placeholder="Cuentanos que plan quieres, cuando quieres partir y si necesitas demo."
                rows={6}
                required
                className="w-full rounded-[1.5rem] border border-slate-100 bg-[#f2f0ea] px-5 py-4 text-slate-900 outline-none transition focus:border-sky-200 focus:bg-white"
              />
            </label>

            <div className="md:col-span-2">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-14 w-full rounded-full bg-slate-950 text-lg text-white shadow-[0_18px_40px_rgba(15,23,42,0.18)] hover:bg-slate-800"
              >
                {isSubmitting
                  ? 'Guardando solicitud...'
                  : selectedPlan
                    ? 'Solicitar plan'
                    : 'Enviar mensaje'}
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
