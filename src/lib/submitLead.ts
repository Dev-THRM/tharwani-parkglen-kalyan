export interface LeadPayload {
  name: string;
  phone: string;
  email?: string;
  source: string;
  botcheck?: string;
}

export interface SubmitResult {
  ok: boolean;
  configured: boolean;
  error?: string;
}

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export async function submitLead(payload: LeadPayload): Promise<SubmitResult> {
  // Quietly succeed if a bot filled the hidden honeypot field
  if (payload.botcheck) {
    return { ok: true, configured: true };
  }

  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;

  // Before the user sets VITE_WEB3FORMS_ACCESS_KEY in .env, keep UX smooth
  if (!accessKey || accessKey.trim() === '' || accessKey === 'your_access_key_here') {
    console.warn(
      '[Web3Forms] VITE_WEB3FORMS_ACCESS_KEY is not configured. Copy .env.example to .env and add your key from https://web3forms.com/.'
    );
    return { ok: true, configured: false };
  }

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `New Enquiry: ${payload.source} — Tharwani Parkglen`,
        from_name: 'Tharwani Parkglen Website',
        name: payload.name.trim(),
        phone: payload.phone.trim(),
        email: payload.email?.trim() || 'Not provided',
        enquiry_for: payload.source,
        page_url: window.location.href,
        botcheck: '',
      }),
    });

    const data = (await response.json()) as { success?: boolean; message?: string };

    if (!response.ok || !data.success) {
      return {
        ok: false,
        configured: true,
        error: data.message || 'Could not submit your enquiry. Please try again or call us.',
      };
    }

    return { ok: true, configured: true };
  } catch {
    return {
      ok: false,
      configured: true,
      error: 'Network error while sending enquiry. Please check your connection or use WhatsApp.',
    };
  }
}
