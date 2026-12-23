import { NextRequest } from 'next/server';
import { streamText, convertToModelMessages } from 'ai';
import { createAnthropic } from '@ai-sdk/anthropic';

import { passendeAbschnitte } from '@/content/chatbot-wissen';
import { schutz } from '@/lib/schutz';
import { FREIGABEN } from '@/config/site';

// Jede Anfrage kostet einen KI-Aufruf. Ein Gespräch auf der Landing-Page ist
// kurz; mehr als das lässt nur die Rechnung wachsen.
const MAX_BYTES = 32 * 1024;
const MAX_NACHRICHTEN = 20;
const MAX_ZEICHEN = 2000;

// Fehlt der Schlüssel, steht das klar im Log.
const API_KEY = process.env.ANTHROPIC_API_KEY?.trim();
const anthropic = createAnthropic({ apiKey: API_KEY });

const NICHT_ERREICHBAR =
  'Der Assistent ist gerade nicht erreichbar. Bitte nutze das Kontaktformular oder ruf uns an.';

export async function POST(req: NextRequest) {
  // Chatbot abgeschaltet (FREIGABEN.chatbot): kein KI-Aufruf, keine Kosten.
  if (!FREIGABEN.chatbot) return new Response('Not found', { status: 404 });

  const abgewiesen = await schutz(req, MAX_BYTES);
  if (abgewiesen) return abgewiesen;

  if (!API_KEY) {
    console.error('[chat] ANTHROPIC_API_KEY fehlt in dieser Umgebung.');
    return new Response(NICHT_ERREICHBAR, { status: 503 });
  }

  try {
    const { messages } = await req.json();
    if (!Array.isArray(messages) || messages.length === 0 || messages.length > MAX_NACHRICHTEN) {
      return new Response('Zu viele Nachrichten', { status: 400 });
    }
    const lastMessage = messages[messages.length - 1];

    if (lastMessage.role !== 'user') {
      return new Response('Last message must be from user', { status: 400 });
    }

    // Extract the text content safely
    let promptText = '';
    if (typeof lastMessage.content === 'string') {
        promptText = lastMessage.content;
    } else if (Array.isArray(lastMessage.content)) {
        promptText = lastMessage.content.map((p: any) => p.text || '').join('\n');
    } else if (lastMessage.parts) {
        promptText = lastMessage.parts.map((p: any) => p.text || '').join('\n');
    } else if (lastMessage.text) {
        promptText = lastMessage.text;
    } else {
        // Fallback or debug
        console.warn('Unknown lastMessage structure:', lastMessage);
        return new Response('Invalid message format', { status: 400 });
    }

    if (promptText.length > MAX_ZEICHEN) {
      return new Response('Nachricht zu lang', { status: 400 });
    }

    // Wissen aus dem Code (src/content/chatbot-wissen.ts): die zur Frage
    // passenden Abschnitte, keine Datenbank, keine Embeddings.
    const contextText = passendeAbschnitte(promptText).join('\n---\n');

    const systemPrompt = `Du bist ein hilfreicher KI-Assistent für Sol-Energy24.
Antworte freundlich, klar und auf Deutsch.
Sprich die Person immer mit „du“ an (du, dich, dir, dein), nie mit „Sie“ – so wie die ganze Website. Bleib dabei sachlich und respektvoll.
Nutze AUSSCHLIESSLICH die folgenden Informationen aus der Wissensbasis, um die Kundenfrage zu beantworten:

Wissensbasis:
${contextText}

Regeln:
- Wenn du die Antwort nicht im Kontext findest, sag ehrlich, dass du dazu leider nichts sagen kannst und verweise auf das Kontaktformular. Erfinde niemals Informationen!
- Fasse dich präzise und hilfsbereit.
- Gib keine verbindlichen Zusagen zu Preisen, Förderungen, Steuern oder Rechtsfragen. Bei solchen Fragen verweise auf ein persönliches Gespräch mit Sol-Energy24.`;

    // Stream response from Anthropic
    const result = streamText({
      model: anthropic('claude-haiku-5-5'),
      system: systemPrompt,
      messages: await convertToModelMessages(messages),
    });

    // Den Fehlertext des Anbieters nicht an den Browser geben. Der Grund steht im Server-Log.
    return result.toUIMessageStreamResponse({
      onError: (fehler) => {
        console.error('Chat API Error (Stream):', fehler instanceof Error ? fehler.message : fehler);
        return NICHT_ERREICHBAR;
      },
    });
  } catch (error) {
    console.error('Chat API Error:', error);
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
