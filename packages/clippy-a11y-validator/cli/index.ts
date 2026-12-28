import { cancel, isCancel, select } from '@clack/prompts';
import {
  coreValidations,
  getAlternativeCorrections,
  getPrimaryCorrection,
  Validator,
  type ValidatorConfig,
} from '@nl-design-system-community/clippy-a11y-validator';
import { createTwoFilesPatch, FILE_HEADERS_ONLY } from 'diff';
import { Window } from 'happy-dom';
import { existsSync, readdirSync, statSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { extname, join, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, styleText } from 'node:util';

const MANIFEST = join(import.meta.dirname, '..', 'package.json');

const { name: PACKAGE_NAME } = JSON.parse(await readFile(MANIFEST, 'utf8')) as { name: string };

const CONFIG_FILE = 'clippy-a11y-validator.config.ts';

const HTML_EXTENSIONS = ['.htm', '.html'];

const SNIPPET_LENGTH = 100;

const EXIT_CODE = { error: 2, ok: 0, violationsFound: 1 };

function help(): string {
  return `
Usage: clippy-validate-html <path...> [options]

Validates HTML documents with the core validations of ${PACKAGE_NAME}.

Arguments:
  path              An .html or .htm file, or a directory to search for them

Options:
  --allow-warnings  Exit with 0 when no issues of error severity are found
  --diff            Apply the correction of each issue and show how each
                    document changes. When an issue offers more than one, ask
                    which; without an answer on stdin, it is left as it is.
                    Nothing is written to disk
  --config <path>   Tune the rules with the settings this module exports
                    by default. Without it, ${CONFIG_FILE}
                    in the working directory is used when it exists:
                    leadParagraphSelector  selector of a lead paragraph, which
                                           may be bold (default
                                           .nl-paragraph--lead)
                    maxHeadingLength       report longer headings (default 60)
                    topHeadingLevel        level 1 to 6 the outline starts at;
                                           2 for content below a page's own
                                           h1 (default 1: a standalone
                                           document that must start with an h1)
  --root <selector> Use this CSS selector as starting point
                    Repeatable
  --skip <selector> Drop everything matching this CSS selector before validating,
                    for demo or example markup that is wrong on purpose.
                    Repeatable
  --help, -h        Show this help
  --verbose, -v     Log more about the process

Exit codes:
  0                 No issues above info severity found
  1                 Issues of error severity found, or of warning severity
                    without --allow-warnings
  2                 The arguments are unusable

Example:
  clippy-validate-html dist --skip [slot=value]
  `.trim();
}

const isHtmlFile = (path: string): boolean => HTML_EXTENSIONS.includes(extname(path).toLowerCase());

const htmlFilesIn = (directory: string): string[] =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);

    if (entry.isDirectory()) return htmlFilesIn(path);

    return entry.isFile() && isHtmlFile(path) ? [path] : [];
  });

const firstLineOf = (error: unknown): string => {
  const message = error instanceof Error ? error.message : String(error);
  return message.split('\n')[0] ?? message;
};

function fail(message: string): never {
  process.stderr.write(`${message}\n`);
  process.exit(EXIT_CODE.error);
}

const isSelector = (value: unknown): boolean => {
  if (typeof value !== 'string') return false;

  try {
    new Window().document.querySelector(value);
    return true;
  } catch {
    return false;
  }
};

async function loadConfig(file: string): Promise<ValidatorConfig> {
  const path = resolve(file);
  if (!existsSync(path)) fail(`Could not read ${path}.`);

  let configModule: { default?: unknown };
  try {
    configModule = (await import(/* @vite-ignore */ pathToFileURL(path).href)) as { default?: unknown };
  } catch (error) {
    fail(`Could not load ${file}: ${firstLineOf(error)}`);
  }

  const config = configModule.default;
  if (typeof config !== 'object' || config === null || Array.isArray(config)) {
    fail(`${file} expects a default export of an object of settings.`);
  }

  const { leadParagraphSelector, maxHeadingLength, topHeadingLevel, ...unknown } = config as Record<string, unknown>;
  const [unknownSetting] = Object.keys(unknown);

  if (unknownSetting !== undefined) fail(`${file} has an unknown setting: ${unknownSetting}.`);
  if (leadParagraphSelector !== undefined && !isSelector(leadParagraphSelector)) {
    fail(`leadParagraphSelector in ${file} expects a CSS selector.`);
  }
  if (maxHeadingLength !== undefined && !(Number.isInteger(maxHeadingLength) && Number(maxHeadingLength) > 0)) {
    fail(`maxHeadingLength in ${file} expects a positive whole number.`);
  }
  if (topHeadingLevel !== undefined && ![1, 2, 3, 4, 5, 6].includes(topHeadingLevel as number)) {
    fail(`topHeadingLevel in ${file} expects a whole number from 1 to 6.`);
  }

  return config as ValidatorConfig;
}

/**
 * The validator reads the DOM through globals, as it does in a browser. Each document is parsed in a window of
 * its own, so `instanceof HTMLElement` holds for its elements. A window holds on to every element of a custom
 * element it has not defined, and so to its document, until it is closed.
 */
const openWindow = (): Window => {
  const window = new Window();
  Object.assign(globalThis, {
    document: window.document,
    DOMParser: window.DOMParser,
    Element: window.Element,
    HTMLElement: window.HTMLElement,
    Node: window.Node,
    NodeFilter: window.NodeFilter,
    XMLSerializer: window.XMLSerializer,
  });
  return window;
};

type CorrectionChoice = { html: string; labels: (string | undefined)[]; rule: string; severity: string; title: string };

const SKIP = -1;

const stdinEnded = new AbortController();
process.stdin.once('end', () => stdinEnded.abort());

/**
 * Asks which correction to apply, the way `changeset` asks its questions. Ctrl+C stops the run; once stdin
 * has ended, as in CI, the issue is skipped.
 */
async function chooseCorrection({ html, labels, rule, severity, title }: CorrectionChoice): Promise<number | null> {
  if (stdinEnded.signal.aborted) return null;

  const choice = await select({
    message: `${severity}: ${rule} — ${title}\n${collapsedHtmlSnippet(html)}`,
    options: [
      ...labels.map((label, index) => ({ label: label ?? `Correction ${index + 1}`, value: index })),
      { label: 'Skip', value: SKIP },
    ],
    output: process.stderr,
    signal: stdinEnded.signal,
  });

  if (isCancel(choice) && stdinEnded.signal.aborted) return null;
  if (isCancel(choice)) {
    cancel('Cancelled while choosing a correction.', { output: process.stderr });
    process.exit(EXIT_CODE.error);
  }

  return choice === SKIP ? null : choice;
}

async function collectViolations(
  files: readonly string[],
  fix: boolean,
  skip: readonly string[],
  rootSelectors?: string[],
  verbose?: boolean,
  config?: ValidatorConfig,
) {
  const byFile: ({ file: string } & Awaited<ReturnType<typeof validateDocument>>)[] = [];
  for (const file of files) {
    const window = openWindow();
    try {
      byFile.push({ file, ...(await validateDocument(file, fix, skip, rootSelectors, verbose, config)) });
    } finally {
      await window.happyDOM.close();
    }
  }

  return byFile;
}

async function validateDocument(
  file: string,
  fix: boolean,
  skip: readonly string[],
  rootSelectors: string[] = ['body'],
  verbose: boolean = false,
  config: ValidatorConfig = {},
) {
  const fileContent = await readFile(file, 'utf8');
  const document = new DOMParser().parseFromString(fileContent, 'text/html');

  if (verbose) {
    console.log(`Validate ${file}`);
  }

  for (const selector of skip) {
    try {
      document.querySelectorAll(selector).forEach((element) => element.remove());
    } catch {
      throw new Error(`${selector} is not a valid CSS selector.`);
    }
  }

  for (const selector of rootSelectors) {
    try {
      document.querySelector(selector);
    } catch {
      throw new Error(`${selector} is not a valid CSS selector.`);
    }
  }

  const validator = new Validator({ config, validations: Object.values(coreValidations) });
  const roots = Array.from(document.querySelectorAll(rootSelectors.join(', ')));
  const violations = validator.validate(roots);

  // Projected before correcting, so the report shows the markup as found.
  const reported = violations.map(({ element, messages, rule, scope, severity }) => ({
    html: element.outerHTML,
    messages,
    rule,
    scope,
    severity,
  }));

  if (!fix) return { violations: reported };

  const serialize = () => {
    const doctype = document.doctype ? `${new XMLSerializer().serializeToString(document.doctype)}\n` : '';
    return `${doctype}${document.documentElement.outerHTML}\n`;
  };
  const original = serialize();

  for (const { corrections = [], element, messages, rule, severity } of violations) {
    if (getAlternativeCorrections(corrections).length === 0) {
      getPrimaryCorrection(corrections)?.execute();
      continue;
    }

    const choice = {
      html: element.outerHTML,
      labels: corrections.map(({ label }) => label),
      rule,
      severity,
      title: messages.title,
    };
    const index = await chooseCorrection(choice); // NOSONAR: one prompt at a time, each correction changes the document
    if (index !== null) corrections[index]?.execute();
  }

  return { corrected: serialize(), original, violations: reported };
}

const collapsedHtmlSnippet = (html: string): string => {
  const collapsed = html.replace(/\s+/g, ' ').trim();
  return collapsed.length > SNIPPET_LENGTH ? `${collapsed.slice(0, SNIPPET_LENGTH - 1)}…` : collapsed;
};

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: {
    'allow-warnings': { default: false, type: 'boolean' },
    config: { type: 'string' },
    diff: { default: false, type: 'boolean' },
    help: { default: false, short: 'h', type: 'boolean' },
    root: { multiple: true, type: 'string' },
    skip: { multiple: true, type: 'string' },
    verbose: { default: false, short: 'v', type: 'boolean' },
  },
});

if (values['help']) {
  process.stdout.write(help() + '\n');
  process.exit(EXIT_CODE.ok);
}

if (positionals.length === 0) fail(`Missing path argument.\n\n${help()}`);

const configFile = values['config'] ?? (existsSync(CONFIG_FILE) ? CONFIG_FILE : undefined);

const config: ValidatorConfig = {
  topHeadingLevel: 1,
  ...(configFile === undefined ? {} : await loadConfig(configFile)),
};

const files = positionals.flatMap((argument) => {
  const path = resolve(argument);
  const stats = statSync(path, { throwIfNoEntry: false });

  if (stats === undefined) fail(`Could not read ${path}.`);
  if (stats.isDirectory()) return htmlFilesIn(path);
  if (!isHtmlFile(path)) fail(`${path} is not an HTML file — expected ${HTML_EXTENSIONS.join(' or ')}.`);

  return [path];
});

if (files.length === 0) fail(`No HTML files found in ${positionals.join(', ')}.`);

const results = await collectViolations(
  files,
  values['diff'],
  values['skip'] ?? [],
  values['root'],
  values['verbose'] ?? false,
  config,
).catch((error: unknown) => fail(firstLineOf(error)));

let total = 0;
let failing = 0;
const passingSeverities = values['allow-warnings'] ? ['info', 'warning'] : ['info'];

const DIFF_LINE_STYLES = { '-': 'red', '@': 'cyan', '+': 'green' } as const;

const styledDiffLine = (line: string): string => {
  const style =
    line.startsWith('---') || line.startsWith('+++') ? 'bold' : DIFF_LINE_STYLES[line[0] as '+' | '-' | '@'];
  return style ? styleText(style, line) : line;
};

for (const { corrected, file, original, violations } of results) {
  if (violations.length === 0) continue;

  total += violations.length;
  failing += violations.filter(({ severity }) => !passingSeverities.includes(severity)).length;
  console.log(relative(process.cwd(), file));

  // `explanation` and `solutions` are HTML for a host to render, which this output is not.
  for (const { html, messages, rule, severity } of violations) {
    console.log(`${severity}: ${rule} — ${messages.title}`);
    console.log(`  ${collapsedHtmlSnippet(html)}`);
    console.log('');
  }

  if (original === undefined || corrected === undefined || original === corrected) continue;

  const name = relative(process.cwd(), file);
  const patch = createTwoFilesPatch(name, name, original, corrected, 'original', 'corrected', {
    headerOptions: FILE_HEADERS_ONLY,
  });
  console.log(patch.trimEnd().split('\n').map(styledDiffLine).join('\n'));
  console.log('');
}

console.log(`${total} issue(s) found in ${files.length} document(s).`);
process.exitCode = failing > 0 ? EXIT_CODE.violationsFound : EXIT_CODE.ok;
