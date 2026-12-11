// Splits a project's rich-text description on its <h2> headings so long
// descriptions can render as separate page sections instead of one wall of text.

export type HtmlSection = { id: string; title: string; html: string };
export type TitledItem = { title?: string; html: string };

export const plainText = (html: string) =>
    html
        .replace(/<[^>]*>/g, ' ')
        .replace(/&nbsp;/g, ' ')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&amp;/g, '&')
        .replace(/\s+/g, ' ')
        .replace(/ ([.,;:!?])/g, '$1')
        .trim();

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function splitOn(tag: 'h2' | 'h3', html: string): { before: string; parts: { title: string; html: string }[] } {
    const chunks = html.split(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'i'));
    const parts: { title: string; html: string }[] = [];
    for (let i = 1; i < chunks.length; i += 2) {
        parts.push({ title: plainText(chunks[i]), html: (chunks[i + 1] || '').trim() });
    }
    return { before: chunks[0].trim(), parts: parts.filter((p) => p.title) };
}

const hasText = (html: string) => plainText(html).length > 0;

/** Only descriptions with two or more <h2> headings are treated as structured. */
export function splitDescription(html = ''): { intro: string; sections: HtmlSection[] } {
    const { before, parts } = splitOn('h2', html);
    if (parts.length < 2) return { intro: html, sections: [] };

    // A heading followed only by an image (e.g. a partner-logo strip) isn't worth its own
    // section: fold it into the previous one under a small sub-heading.
    const merged: { title: string; html: string }[] = [];
    for (const p of parts) {
        const prev = merged[merged.length - 1];
        if (prev && !hasText(p.html) && /<img\b/i.test(p.html)) {
            prev.html += `<h4>${p.title}</h4>${p.html}`;
        } else {
            merged.push({ ...p });
        }
    }
    return { intro: before, sections: merged.map((p) => ({ ...p, id: slugify(p.title) })) };
}

// <p><strong>Work Package One (WP-1):</strong> text…</p> — a labelled paragraph (not in a list).
const LABEL_P = /(?<!<li[^>]*>\s*)<p([^>]*)>\s*<strong>([^<]{2,80})<\/strong>\s*(:?)([\s\S]*?)<\/p>/gi;

/**
 * Splits on <h3> sub-headings. Without any, 2+ "Label: text" paragraphs are used as the
 * steps instead, so a list of work packages / phases still reads as a sequence.
 */
export function splitSteps(html: string) {
    if (!/<h3[\s>]/i.test(html)) {
        const isLabel = (label: string, colon: string, rest: string) =>
            (plainText(label).endsWith(':') || colon === ':') && hasText(rest);
        const count = [...html.matchAll(LABEL_P)].filter((m) => isLabel(m[2], m[3], m[4])).length;
        if (count >= 2) {
            html = html.replace(LABEL_P, (m, attrs: string, label: string, colon: string, rest: string) =>
                isLabel(label, colon, rest)
                    ? `<h3>${plainText(label).replace(/:$/, '')}</h3><p${attrs}>${rest.trim()}</p>`
                    : m
            );
        }
    }
    return splitOn('h3', html);
}

/**
 * When `html` ends in a single list whose items all read "Bold title: text",
 * returns the copy before the list and the items; otherwise null.
 */
export function titledList(html: string): { before: string; ordered: boolean; items: TitledItem[] } | null {
    const m = html.trim().match(/^([\s\S]*?)<(ol|ul)\b[^>]*>([\s\S]*)<\/\2>$/i);
    if (!m || /<(ol|ul)\b/i.test(m[3])) return null;
    const lis = [...m[3].matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)].map((x) =>
        x[1].trim().replace(/^<p[^>]*>/i, '').replace(/<\/p>$/i, '').trim()
    );
    if (lis.length === 0 || lis.some((li) => !/^<strong>/i.test(li))) return null;
    const items = lis.map((li) => {
        const t = li.match(/^<strong>([\s\S]*?)<\/strong>\s*(:?)\s*([\s\S]*)$/i)!;
        // "Bold title: text" splits into title + body. A bold lead-in that runs on into the
        // sentence ("<b>Developing methodologies</b> for mapping…") stays whole as the body.
        const labelled = plainText(t[1]).endsWith(':') || t[2] === ':';
        return labelled ? { title: plainText(t[1]).replace(/:$/, ''), html: t[3] } : { html: li };
    });
    return { before: m[1].trim(), ordered: m[2].toLowerCase() === 'ol', items };
}

/** The first real paragraph, so a leading "Introduction" heading isn't the excerpt. */
export function excerptOf(html = ''): string {
    const paras = [...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map((m) => plainText(m[1]));
    return paras.find((p) => p.length > 80) || plainText(html);
}

/** "Policy: To propose…" → { title: "Policy", body: "To propose…" } */
export function splitLabel(text: string): { title?: string; body: string } {
    const m = text.match(/^([A-Z][^:.]{2,40}):\s+([\s\S]+)$/);
    return m ? { title: m[1].trim(), body: m[2].trim() } : { body: text };
}
