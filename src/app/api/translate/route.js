import { NextResponse } from 'next/server';

export async function POST(req) {
    try {
        const { text, to } = await req.json();

        if (!text || !to) {
            return NextResponse.json({ error: 'Text and target language are required' }, { status: 400 });
        }

        // Use the highly reliable Google Translate GTX endpoint (no API key required)
        const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${to}&dt=t&dt=rm&q=${encodeURIComponent(text)}`;

        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Google Translate API returned status ${response.status}`);
        }

        const data = await response.json();

        // The GTX endpoint returns an array where:
        // data[0] contains the translated segments.
        // data[0][i][0] is the translated text segment.
        // data[0][i][1] is the transliteration (pronunciation) if requested via dt=rm.

        let translatedText = '';
        let pronunciation = null;

        if (data && data[0]) {
            data[0].forEach(segment => {
                if (segment[0]) translatedText += segment[0];

                // If segment[1] exists, it's usually the transliterated pronunciation for that segment
                // The first segment with transliteration is typically the Romanized version of the target string.
                if (segment[1] && !pronunciation) {
                    pronunciation = segment[1];
                }
            });
            // Sometimes the transliteration for the entire text is provided at data[0][...][2] or similar,
            // but the loop above captures the dt=rm result which is usually segment[1].

            // In the specific case of dt=rm, [0][1] might contain the transliteration of the target text
            if (data[0].length > 1 && data[0][1][1] === null && data[0][1][0] === null && data[0][1][2]) {
                pronunciation = data[0][1][2];
            } else if (data[0].length > 1 && data[0][1] && typeof data[0][1] === 'string') {
                pronunciation = data[0][1];
            }
        } else {
            throw new Error("Invalid response format from Google Translate");
        }

        return NextResponse.json({
            translatedText: translatedText.trim(),
            pronunciation: pronunciation ? pronunciation.trim() : null
        });
    } catch (error) {
        console.error('Translation error:', error);
        return NextResponse.json({ error: 'Failed to translate', details: error.message }, { status: 500 });
    }
}
