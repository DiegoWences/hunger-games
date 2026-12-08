/* Puente con la API de Claude: la página manda el prompt (ver public/js/prompts.js) y recibe el texto */
import Anthropic from '@anthropic-ai/sdk';
import { HAS_KEY, MODEL, EFFORT, MAX_TOKENS } from './config.js';

export const client = HAS_KEY ? new Anthropic() : null;

export async function sample(prompt) {
  const msg = await client.beta.messages.create({
    model: MODEL,
    max_tokens: MAX_TOKENS,
    thinking: { type: 'adaptive' },
    output_config: { effort: EFFORT },
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    messages: [{ role: 'user', content: prompt }],
  });
  if (msg.stop_reason === 'refusal') throw Object.assign(new Error('La IA ha rechazado la petición'), { status: 422 });
  return msg.content.filter(b => b.type === 'text').map(b => b.text).join('');
}
