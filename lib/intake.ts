import { z } from 'zod';
import { plans } from '@/lib/plans';
import { getSupabaseAdminClient, isSupabaseConfigured } from '@/lib/supabase-admin';

const planIds = plans.map((plan) => plan.id) as [string, ...string[]];

export const intakeSchema = z
  .object({
    requestType: z.enum(['contact', 'plan']).default('contact'),
    firstName: z.string().trim().min(2, 'First name is required'),
    lastName: z.string().trim().min(2, 'Last name is required'),
    phone: z.string().trim().min(6, 'Phone number is required'),
    email: z.string().trim().email('A valid email is required'),
    clinicName: z
      .string()
      .trim()
      .min(2, 'Clinic name is required')
      .max(120)
      .optional()
      .or(z.literal('')),
    staffSize: z.string().trim().max(60).optional().or(z.literal('')),
    selectedPlan: z.enum(planIds).optional(),
    billingCycle: z.enum(['monthly', 'yearly']).optional(),
    message: z.string().trim().min(10, 'Message must be at least 10 characters'),
  })
  .superRefine((payload, context) => {
    if (payload.requestType === 'plan' && !payload.selectedPlan) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['selectedPlan'],
        message: 'A selected plan is required for plan requests.',
      });
    }

    if (payload.requestType === 'plan' && !payload.billingCycle) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['billingCycle'],
        message: 'A billing cycle is required for plan requests.',
      });
    }
  });

export type IntakePayload = z.infer<typeof intakeSchema>;

export type IntakeRecord = {
  id: string;
  status: string;
  storage: 'supabase' | 'fallback';
};

export async function createIntakeRecord(payload: IntakePayload): Promise<IntakeRecord> {
  const status = payload.requestType === 'plan' ? 'pending_payment' : 'new';

  if (!isSupabaseConfigured()) {
    const fallbackId = `local-${Date.now()}`;
    console.log('Supabase is not configured. Intake stored in fallback mode:', {
      id: fallbackId,
      status,
      payload,
    });

    return {
      id: fallbackId,
      status,
      storage: 'fallback',
    };
  }

  const supabase = getSupabaseAdminClient();

  const { data, error } = await supabase
    .from('plan_requests')
    .insert({
      request_type: payload.requestType,
      status,
      first_name: payload.firstName,
      last_name: payload.lastName,
      email: payload.email,
      phone: payload.phone,
      clinic_name: payload.clinicName || null,
      staff_size: payload.staffSize || null,
      selected_plan: payload.selectedPlan || null,
      billing_cycle: payload.billingCycle || null,
      message: payload.message,
      metadata: {
        source: 'landing_page',
        paymentGatewayConnected: false,
      },
    })
    .select('id, status')
    .single();

  if (error || !data) {
    throw new Error(error?.message || 'Could not create intake record.');
  }

  return {
    id: data.id,
    status: data.status,
    storage: 'supabase',
  };
}
