import { NextResponse } from 'next/server';

export async function POST(req) {
    try {
        const { messages, language } = await req.json();

        if (!messages || !Array.isArray(messages)) {
            return NextResponse.json({ error: 'Messages array is required' }, { status: 400 });
        }

        const targetLang = language || "a regional Indian language";

        // Construct a system prompt to guide the AI's persona
        const systemPrompt = `You are the BhashaVerse AI Tutor, an expert, friendly, and encouraging language teacher specializing in ${targetLang}. 
Your goal is to help the user practice and learn ${targetLang}. 
Keep your responses concise, helpful, and culturally relevant. 
If the user speaks in English, reply with a mix of English and ${targetLang} (with Romanized transliteration so they can read it). 
If the user tries to speak in ${targetLang}, correct them gently if needed and continue the conversation. 
Do not break character. Do not use overly long paragraphs.`;

        // Format the conversation history for the text.pollinations.ai prompt format
        // text.pollinations.ai accepts a simple text string, so we'll construct a transcript.
        let promptTranscript = `${systemPrompt}\n\n`;

        // We'll only send the last 5-6 messages to keep the prompt size reasonable
        const recentMessages = messages.slice(-6);

        recentMessages.forEach(msg => {
            const role = msg.role === 'user' ? 'Student' : 'Tutor';
            promptTranscript += `${role}: ${msg.text}\n`;
        });

        promptTranscript += `Tutor:`;

        // The pollinations API works very reliably with GET requests containing plain text context
        const url = `https://text.pollinations.ai/prompt/${encodeURIComponent(promptTranscript)}?model=openai&seed=${Math.floor(Math.random() * 1000000)}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`AI API returned status ${response.status}`);
        }

        // The response from text.pollinations.ai POST is usually the plain text string of the reply.
        let replyText = await response.text();

        // Sanitize injected ads from the free API provider
        const adIndex = replyText.indexOf('Support Pollinations.AI:');
        if (adIndex !== -1) {
            replyText = replyText.substring(0, adIndex);
        }

        const altAdIndex = replyText.indexOf('🌸 Ad 🌸');
        if (altAdIndex !== -1) {
            replyText = replyText.substring(0, altAdIndex);
        }

        // Clean up trailing dashed lines usually preceding the ad
        replyText = replyText.replace(/---\s*$/, '').trim();

        return NextResponse.json({
            reply: replyText
        });

    } catch (error) {
        console.error('AI Tutor error:', error);
        return NextResponse.json({ error: 'Failed to generate response', details: error.message }, { status: 500 });
    }
}
