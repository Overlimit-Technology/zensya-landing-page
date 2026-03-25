import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createIntakeRecord, intakeSchema } from '@/lib/intake';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const payload = intakeSchema.parse(body);
    const record = await createIntakeRecord(payload);
    const isPlanRequest = payload.requestType === 'plan';

    return NextResponse.json(
      {
        success: true,
        message: isPlanRequest
          ? 'Plan request created successfully. You can now continue with payment integration.'
          : 'Your message was sent successfully.',
        requestId: record.id,
        status: record.status,
        storage: record.storage,
        payment: isPlanRequest
          ? {
              readyForGateway: true,
              provider: null,
            }
          : null,
      },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          message: 'Please review the form fields.',
          errors: error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    console.error('Contact API error:', error);

    return NextResponse.json(
      {
        success: false,
        message: 'We could not send your message right now.',
      },
      { status: 500 }
    );
  }
}
