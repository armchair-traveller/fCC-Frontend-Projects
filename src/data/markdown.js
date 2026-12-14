import { Remarkable } from "remarkable";

export const DEFAULT_MARKDOWN = `
# my dog is

## Not my dog

[But a cog]()
\`Maybe.\`

\`\`\`
And twice the ferociousness
\`\`\`

- Of a squirrel

> You see...

![Friendly squirrel](https://www.pbs.org/wgbh/nova/media/images/iStock-473012660.width-1500.jpg)

**That's very ferocious!**
  `;

const md = new Remarkable({ breaks: true });

export function renderMarkdown(source) {
  return md.render(source);
}
