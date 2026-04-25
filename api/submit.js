export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const {
    service, title, reference_tracks, notes, file_link,
    first_name, last_name, email, company, vat_number,
    address_line1, address_line2, city, postal_code, country,
  } = req.body || {};

  if (!service || !first_name || !last_name || !email) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const variables = {
    service, title, reference_tracks, notes, file_link,
    first_name, last_name, email, company, vat_number,
    address_line1, address_line2, city, postal_code, country,
  };

  try {
    await sendEmail({
      to: 'bytebvba@gmail.com',
      template_id: 'new-track-submission',
      variables,
    });

    await sendEmail({
      to: email,
      template_id: 'submission-received',
      variables,
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('submit email error:', err);
    return res.status(500).json({ error: 'Failed to send email' });
  }
}

async function sendEmail({ to, template_id, variables }) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'Byte Audioworks <info@byteaudioworks.com>',
      to: [to],
      template_id,
      variables,
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Resend ${response.status}: ${text}`);
  }

  return response.json();
}
