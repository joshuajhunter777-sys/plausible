
import fetch from 'node-fetch';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { scenario, recipient, tone, detail, extra } = req.body;

  const prompt = `
Write a short, believable excuse message.
Scenario: ${scenario}
Recipient: ${recipient}
Tone: ${tone}
Detail level: ${detail}
Extra detail: ${extra}
Keep it natural and human. Avoid illegal or harmful content.
  `.trim();

  try {
    const aiRes = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'You write natural, human-like short excuses. Never mention that you are AI.' },
          { role: 'user', content: prompt },
        ],
        max_tokens: 200,
        temperature: 0.8,
      }),
    });

    const data = await aiRes.json();
    const output = data.choices?.[0]?.message?.content || 'Error generating excuse';

    res.status(200).json({ output });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}
