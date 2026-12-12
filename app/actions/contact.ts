'use server'

export type ContactField = 'name' | 'email' | 'message'

export type ContactState = {
  status: 'idle' | 'success' | 'error' | 'unconfigured'
  message?: string
  errors?: Partial<Record<ContactField, string>>
  values?: Partial<Record<ContactField, string>>
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export async function sendContactMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const read = (key: string) => {
    const v = formData.get(key)
    return typeof v === 'string' ? v.trim() : ''
  }

  const values = { name: read('name'), email: read('email'), message: read('message') }

  if (read('company')) {
    return { status: 'success', message: 'Thanks! Your message has been sent.' }
  }

  const errors: ContactState['errors'] = {}
  if (values.name.length < 2 || values.name.length > 100) errors.name = 'Please enter your name (2–100 characters).'
  if (!EMAIL_RE.test(values.email) || values.email.length > 200) errors.email = 'Please enter a valid email address.'
  if (values.message.length < 10 || values.message.length > 5000)
    errors.message = 'Your message should be between 10 and 5000 characters.'

  if (Object.keys(errors).length > 0) {
    return { status: 'error', message: 'Please fix the highlighted fields.', errors, values }
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL
  if (!apiKey || !to) {
    return {
      status: 'unconfigured',
      message: "The contact form isn't connected to an email service yet, so your message wasn't sent.",
      values,
    }
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>',
        to: [to],
        reply_to: values.email,
        subject: `Portfolio message from ${values.name}`,
        text: `From: ${values.name} <${values.email}>\n\n${values.message}`,
      }),
    })
    if (!res.ok) throw new Error(`Resend responded ${res.status}`)
  } catch (error) {
    console.error('[contact] send failed:', error)
    return { status: 'error', message: 'Something went wrong sending your message. Please try again.', values }
  }

  return { status: 'success', message: "Thanks! Your message has been sent — I'll get back to you soon." }
}
