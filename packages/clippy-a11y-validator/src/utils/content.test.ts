import { describe, expect, it } from 'vitest';
import { render } from '../test-helpers/render.ts';
import { hasInformativeContentBetween } from './content.ts';

const hasContentBetween = (html: string): boolean => {
  const container = render(`<div>${html}</div>`);
  return hasInformativeContentBetween(container.querySelector('#start')!, container.querySelector('#end')!);
};

const START = '<h2 id="start">Sectie</h2>';
const END = '<p id="end">Alinea</p>';

describe('hasInformativeContentBetween', () => {
  it.each([
    ['a paragraph', '<p>1 januari 2026</p>'],
    ['a list', '<ul><li>Paspoort</li></ul>'],
    ['a table', '<table><tbody><tr><td>Paspoort</td></tr></tbody></table>'],
    ['a select', '<select><option>Paspoort</option></select>'],
    ['loose text', 'Losse tekst'],
    ['an aside', '<aside><h3>Zie ook</h3><p>Meer informatie</p></aside>'],
    ['a nav', '<nav><ul><li><a href="#kosten">Kosten</a></li></ul></nav>'],
    ['an image with alt text', '<p><img alt="Een pasfoto" src="x.png"></p>'],
    ['a figure with alt text', '<figure><img alt="Een pasfoto" src="x.png"></figure>'],
    [
      'a decorative image with a caption',
      '<figure><img alt="" src="x.png"><figcaption>Bijschrift</figcaption></figure>',
    ],
    ['an svg with a title', '<svg><title>Logo</title></svg>'],
    ['an svg with an aria-label', '<svg role="img" aria-label="Logo"></svg>'],
    ['an object with fallback text', '<object>Plattegrond</object>'],
    ['an element with the role of an image', '<span role="img" aria-label="Blij"></span>'],
    ['a video', '<video src="x.mp4"></video>'],
    ['an iframe', '<iframe title="Kaart"></iframe>'],
    ['a text field', '<input type="text">'],
  ])('finds %s', (_scenario, html) => {
    expect(hasContentBetween(`${START}${html}${END}`)).toBe(true);
  });

  it.each([
    ['nothing', ''],
    ['whitespace', '<p> </p>'],
    ['an image with an empty alt', '<figure><img alt="" src="x.png"></figure>'],
    ['an image without an alt', '<img src="x.png">'],
    ['an image with the role presentation', '<img role="presentation" alt="Een pasfoto" src="x.png">'],
    ['an svg without a name', '<svg><path d="M0 0h1v1z"></path></svg>'],
    ['an aria-hidden svg with a title', '<svg aria-hidden="true"><title>Logo</title></svg>'],
    ['an svg with the role none', '<svg role="none"><title>Logo</title></svg>'],
    ['an object without a name', '<object></object>'],
    ['a hidden input', '<input type="hidden" value="x">'],
    ['a noscript element', '<noscript>Zet JavaScript aan</noscript>'],
    ['a script element', '<script type="application/json">{}</script>'],
    ['a style element', '<style>p { color: red; }</style>'],
    ['a template element', '<template><p>Sjabloon</p></template>'],
    ['a hidden element', '<p hidden>Verborgen</p>'],
    ['an aria-hidden element', '<p aria-hidden="true">Verborgen</p>'],
    ['a hidden container', '<div hidden><ul><li>Verborgen</li></ul><img alt="Verborgen" src="x.png"></div>'],
  ])('ignores %s', (_scenario, html) => {
    expect(hasContentBetween(`${START}${html}${END}`)).toBe(false);
  });

  it('ignores content before the first and after the second element', () => {
    expect(hasContentBetween(`<p>Ervoor</p>${START}${END}<p>Erna</p>`)).toBe(false);
  });

  it('finds no content between elements in different trees, such as a shadow root', () => {
    const container = render(`<div>${START}<div id="host"></div><p>Erna</p></div>`);
    const shadowRoot = container.querySelector('#host')!.attachShadow({ mode: 'open' });
    shadowRoot.innerHTML = `<p>Tekst</p>${END}`;

    expect(hasInformativeContentBetween(container.querySelector('#start')!, shadowRoot.querySelector('#end')!)).toBe(
      false,
    );
  });

  it('ignores the rest of the heading group', () => {
    expect(hasContentBetween(`<hgroup>${START}<p>Ondertitel</p></hgroup>${END}`)).toBe(false);
  });

  it('looks across containers, at any depth', () => {
    const nest = (html: string): string => `${'<div>'.repeat(10)}${html}${'</div>'.repeat(10)}`;

    expect(hasContentBetween(`${nest(START)}${nest(END)}`)).toBe(false);
    expect(hasContentBetween(`${nest(START)}${nest('Tekst')}${nest(END)}`)).toBe(true);
  });
});
