'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function approveSubmission(formData: FormData) {
  const id = formData.get('id') as string;
  const notes = formData.get('notes') as string;

  await prisma.agentSubmission.update({
    where: { id },
    data: {
      status: 'APPROVED',
      reviewNotes: notes || null,
    },
  });

  revalidatePath(`/admin/submissions/${id}`);
  revalidatePath('/admin/submissions');
  revalidatePath('/agents');
}

export async function rejectSubmission(formData: FormData) {
  const id = formData.get('id') as string;
  const notes = formData.get('notes') as string;

  await prisma.agentSubmission.update({
    where: { id },
    data: {
      status: 'REJECTED',
      reviewNotes: notes || null,
    },
  });

  revalidatePath(`/admin/submissions/${id}`);
  revalidatePath('/admin/submissions');
  revalidatePath('/agents');
}
