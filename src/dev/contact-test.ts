import type { APIRoute } from 'astro';
import { contactFieldNames, validateContact, type ContactDetails } from '../lib/contact-form';

export const prerender = false;

export const POST: APIRoute = async ({ request, url }) => {
  const data: unknown = await request.json().catch(() => null);
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return Response.json({ ok: false }, { status: 400 });
  }

  const submitted = data as Record<string, unknown>;
  const details = {} as ContactDetails;
  for (const field of contactFieldNames) {
    const value = submitted[field];
    if (typeof value !== 'string') return Response.json({ ok: false }, { status: 400 });
    details[field] = value.trim();
  }
  const errors = validateContact(details);
  if (Object.keys(errors).length > 0) return Response.json({ errors }, { status: 422 });
  if (url.searchParams.get('result') === 'error') return Response.json({ ok: false }, { status: 503 });

  return Response.json({ ok: true });
};
