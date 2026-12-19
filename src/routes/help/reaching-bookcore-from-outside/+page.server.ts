import MarkdownIt from 'markdown-it';
import text from '#lib/help/reaching.md?raw';

export const load = () => ({
	html: new MarkdownIt({ html: false, typographer: true }).render(text)
});
