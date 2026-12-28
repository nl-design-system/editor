import { execFile } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { build } from 'vite';
import { beforeAll, describe, expect, it } from 'vitest';

const CLI = fileURLToPath(new URL('../dist/cli.js', import.meta.url));
const FIXTURE = fileURLToPath(new URL('./fixtures/document.html', import.meta.url));
const FIXTURE_DIRECTORY = fileURLToPath(new URL('./fixtures/', import.meta.url));
const PACKAGE_ROOT = fileURLToPath(new URL('..', import.meta.url));
const VALIDATOR_CONFIG = fileURLToPath(new URL('../vite.validator.config.ts', import.meta.url));
const CLI_CONFIG = fileURLToPath(new URL('../vite.cli.config.ts', import.meta.url));

type Result = { code: number; stderr: string; stdout: string };

/** Runs the CLI with `input` as every key pressed on stdin. */
const execute = async (args: string[], { cwd, input = '' }: { cwd?: string; input?: string } = {}): Promise<Result> => {
  try {
    const running = promisify(execFile)(process.execPath, [CLI, ...args], { cwd });
    running.child.stdin?.end(input);
    const { stderr, stdout } = await running;
    return { code: 0, stderr, stdout };
  } catch (error) {
    const { code = 1, stderr = '', stdout = '' } = error as Partial<Result>;
    return { code, stderr, stdout };
  }
};

const runWithInput = (input: string, ...args: string[]): Promise<Result> => execute(args, { input });

/** Writes `source` as clippy-a11y-validator.config.ts in a directory of its own. */
const writeConfig = (source: string): string => {
  const path = join(mkdtempSync(join(tmpdir(), 'clippy-a11y-validator-')), 'clippy-a11y-validator.config.ts');
  writeFileSync(path, source);
  return path;
};

const ENTER = '\r';
const DOWN = '\u001B[B';

const run = (...args: string[]): Promise<Result> => execute(args);

// Both entry points are built, so the tests never run against a stale bin or a stale library.
beforeAll(async () => {
  await build({ configFile: VALIDATOR_CONFIG, logLevel: 'silent', root: PACKAGE_ROOT });
  await build({ configFile: CLI_CONFIG, logLevel: 'silent', root: PACKAGE_ROOT });
}, 120_000);

describe('validate-html', () => {
  it('reports every violation in the fixture and exits with 1', async () => {
    const { code, stdout } = await run(FIXTURE);

    expect(stdout).toContain('24 issue(s) found in 1 document(s).');
    expect(code).toBe(1);
  });

  it('names the rule, the message and the offending markup', async () => {
    const { stdout } = await run(FIXTURE);

    expect(stdout).toContain('warning: PARAGRAPH_SHOULD_NOT_BE_ENTIRELY_BOLD — Hele alinea is dikgedrukt');
    expect(stdout).toContain('<p><b>De aanvraag duurt vijf werkdagen.</b></p>');
    expect(stdout).toContain('info: PARAGRAPH_SHOULD_NOT_RESEMBLE_HEADING');
    expect(stdout).toContain('info: PARAGRAPH_SHOULD_NOT_BE_EMPTY — Alinea heeft geen inhoud');
  });

  it('reports violations from every component the fixture exercises', async () => {
    const { stdout } = await run(FIXTURE);

    const reported = new Set(stdout.match(/[A-Z][A-Z_]{8,}/g) ?? []);

    expect([...reported].sort()).toEqual([
      'DESCRIPTION_LIST_MUST_CONTAIN_TERM',
      'DESCRIPTION_SHOULD_NOT_BE_EMPTY',
      'DESCRIPTION_TERM_MUST_HAVE_DESCRIPTION',
      'DESCRIPTION_TERM_SHOULD_NOT_BE_EMPTY',
      'HEADING_LEVEL_MUST_NOT_SKIP',
      'HEADING_MUST_NOT_BE_EMPTY',
      'HEADING_SHOULD_NOT_CONTAIN_BOLD_OR_ITALIC',
      'IMAGE_MUST_HAVE_ALT_TEXT',
      'LINK_SHOULD_NOT_BE_EMPTY',
      'LINK_SHOULD_NOT_BE_TOO_GENERIC',
      'ORDERED_LIST_ITEM_SHOULD_NOT_BE_EMPTY',
      'PARAGRAPH_SHOULD_NOT_BE_EMPTY',
      'PARAGRAPH_SHOULD_NOT_BE_ENTIRELY_BOLD',
      'PARAGRAPH_SHOULD_NOT_CONTAIN_EMPTY_FORMATTING',
      'PARAGRAPH_SHOULD_NOT_CONTAIN_UNDERLINED_TEXT',
      'PARAGRAPH_SHOULD_NOT_RESEMBLE_HEADING',
      'PARAGRAPH_SHOULD_NOT_RESEMBLE_LIST',
      'TABLE_CAPTION_SHOULD_NOT_BE_EMPTY',
      'TABLE_CELL_SHOULD_NOT_BE_EMPTY',
      'TABLE_MUST_HAVE_HEADINGS',
      'TABLE_MUST_HAVE_MULTIPLE_ROWS',
      'UNORDERED_LIST_ITEM_SHOULD_NOT_BE_EMPTY',
    ]);
  });

  it('expects a standalone document that starts with an h1, unless topHeadingLevel says otherwise', async () => {
    const [standalone, embedded] = await Promise.all([
      run(FIXTURE, '--skip', 'h1'),
      run(FIXTURE, '--skip', 'h1', '--config', writeConfig('export default { topHeadingLevel: 2 };')),
    ]);

    expect(standalone.stdout).toContain('info: HEADING_MUST_START_AT_LEVEL_ONE');
    expect(embedded.stdout).not.toContain('HEADING_MUST_START_AT_LEVEL_ONE');
  });

  it('leaves the well-formed heading outline of the fixture alone', async () => {
    const { stdout } = await run(FIXTURE);

    expect(stdout).not.toContain('HEADING_MUST_START_AT_LEVEL_ONE');
    expect(stdout).not.toContain('HEADING_LEVEL_ONE_MUST_BE_UNIQUE');
  });

  it('prints the severity, the rule and the message, but not the documentation link', async () => {
    const { stdout } = await run(FIXTURE);

    expect(stdout).toContain('error: HEADING_MUST_NOT_BE_EMPTY — Kop heeft geen inhoud');
    expect(stdout).not.toContain('https://nldesignsystem.nl');
  });

  it('leaves the valid paragraphs of the fixture alone', async () => {
    const { stdout } = await run(FIXTURE);

    expect(stdout).not.toContain('U vraagt een paspoort aan bij de gemeente');
    expect(stdout).not.toContain('Een paspoort kost');
  });

  it('shows the corrections as a diff of each document', async () => {
    const { stdout } = await runWithInput(ENTER, FIXTURE, '--diff');
    const name = relative(process.cwd(), FIXTURE);

    expect(stdout).toContain(`--- ${name}\toriginal\n+++ ${name}\tcorrected`);
    expect(stdout).toMatch(/^-\s*<p><strong>Let op:<\/strong> <strong>u betaalt/m);
    expect(stdout).toMatch(/^\+\s*<p>Let op: u betaalt bij de aanvraag zelf en niet bij het ophalen\.<\/p>$/m);
  });

  it('reports the markup as it was found, before correcting', async () => {
    const { stdout } = await runWithInput(ENTER, FIXTURE, '--diff');

    expect(stdout).toMatch(/^ {2}<p><strong>Let op:<\/strong> <strong>u betaalt/m);
  });

  it('shows no diff without --diff', async () => {
    const { stdout } = await run(FIXTURE);

    expect(stdout).not.toMatch(/^--- /m);
  });

  it('keeps the exit code of the issues it found', async () => {
    const { code, stdout } = await run(FIXTURE, '--diff');

    expect(stdout).toContain('24 issue(s) found in 1 document(s).');
    expect(code).toBe(1);
  });

  it('writes nothing to disk', async () => {
    const before = readFileSync(FIXTURE, 'utf8');

    await runWithInput(ENTER, FIXTURE, '--diff');

    expect(readFileSync(FIXTURE, 'utf8')).toBe(before);
    expect(readdirSync(FIXTURE_DIRECTORY)).toEqual(['document.html']);
  });

  it('asks which correction to apply when an issue offers more than one', async () => {
    const { stderr } = await runWithInput(ENTER, FIXTURE, '--diff');

    expect(stderr).toContain('warning: PARAGRAPH_SHOULD_NOT_BE_ENTIRELY_BOLD — Hele alinea is dikgedrukt');
    expect(stderr).toContain('Dikgedrukt verwijderen');
    expect(stderr).toContain('Omzetten naar kopniveau 3');
    expect(stderr).toContain('Omzetten naar kopniveau 2');
    expect(stderr).toContain('Skip');
  });

  it('leaves an issue with several corrections alone when it is skipped or goes unanswered', async () => {
    const [skipped, unanswered] = await Promise.all([
      runWithInput(`${DOWN}${DOWN}${DOWN}${ENTER}`, FIXTURE, '--diff'),
      run(FIXTURE, '--diff'),
    ]);

    expect(skipped.stdout).not.toMatch(/^[-+].*Let op/m);
    expect(unanswered.stdout).not.toMatch(/^[-+].*Let op/m);
  });

  it('leaves the empty paragraphs out of the diff, as they have no correction', async () => {
    const { stdout } = await run(FIXTURE, '--diff');

    expect(stdout).toContain('info: PARAGRAPH_SHOULD_NOT_BE_EMPTY');
    expect(stdout).not.toMatch(/^-\s*<p><\/p>$/m);
  });

  it('prints the usage when no path is given', async () => {
    const { code, stderr } = await run();

    expect(stderr).toContain('Missing path argument.');
    expect(stderr).toContain('Usage: clippy-validate-html <path...> [options]');
    expect(code).toBe(2);
  });

  it('prints the usage on --help', async () => {
    const { code, stdout } = await run('--help');

    expect(stdout).toContain('Usage: clippy-validate-html <path...> [options]');
    expect(code).toBe(0);
  });

  it('walks a directory for HTML documents', async () => {
    const { code, stdout } = await run(FIXTURE_DIRECTORY);

    expect(stdout).toContain('24 issue(s) found in 1 document(s).');
    expect(stdout).toContain(relative(process.cwd(), FIXTURE));
    expect(code).toBe(1);
  });

  it('validates every path it is given', async () => {
    const { stdout } = await run(FIXTURE, FIXTURE);

    expect(stdout).toContain('48 issue(s) found in 2 document(s).');
  });

  it('frees each document once validated, even one with a custom element that is never defined', async () => {
    const directory = mkdtempSync(join(tmpdir(), 'clippy-validate-html-'));
    const page = `<main><h1>Titel</h1><my-element>${'<p>Een alinea met gewone tekst.</p>'.repeat(3000)}</my-element></main>`;
    for (let index = 0; index < 100; index++) writeFileSync(join(directory, `${index}.html`), page);

    try {
      const { stdout } = await promisify(execFile)(process.execPath, ['--max-old-space-size=128', CLI, directory]);

      expect(stdout).toContain('0 issue(s) found in 100 document(s).');
    } finally {
      rmSync(directory, { force: true, recursive: true });
    }
  }, 60_000);

  it('drops the elements matching --skip before validating', async () => {
    const { code, stdout } = await run(FIXTURE, '--skip', 'article');

    expect(stdout).toContain('0 issue(s) found in 1 document(s).');
    expect(code).toBe(0);
  });

  it('skips only what the selector matches', async () => {
    const { stdout } = await run(FIXTURE, '--skip', 'section');

    expect(stdout).toContain('4 issue(s) found in 1 document(s).');
  });

  it('validates only within the elements matching --root', async () => {
    const config = writeConfig('export default { topHeadingLevel: 2 };');
    const { stdout } = await run(FIXTURE, '--root', 'section:first-of-type', '--config', config);

    expect(stdout).toContain('1 issue(s) found in 1 document(s).');
    expect(stdout).toContain('warning: PARAGRAPH_SHOULD_NOT_BE_ENTIRELY_BOLD');
    expect(stdout).not.toContain('PARAGRAPH_SHOULD_NOT_BE_EMPTY');
  });

  it('validates within every --root it is given', async () => {
    const { stdout } = await run(
      FIXTURE,
      '--root',
      'section:first-of-type',
      '--root',
      'section:last-of-type',
      '--config',
      writeConfig('export default { topHeadingLevel: 2 };'),
    );

    expect(stdout).toContain('20 issue(s) found in 1 document(s).');
  });

  it('tunes the rules with --config', async () => {
    const [standard, tuned] = await Promise.all([
      run(FIXTURE, '--skip', 'section'),
      run(
        FIXTURE,
        '--skip',
        'section',
        '--config',
        writeConfig(
          "import type { ValidatorConfig } from '@nl-design-system-community/clippy-a11y-validator';\n" +
            'export default { maxHeadingLength: 10 } satisfies ValidatorConfig;',
        ),
      ),
    ]);

    expect(standard.stdout).not.toContain('HEADING_SHOULD_NOT_BE_TOO_LONG');
    expect(tuned.stdout).toContain('info: HEADING_SHOULD_NOT_BE_TOO_LONG');
    expect(tuned.stdout).toContain('<h1>Paspoort aanvragen</h1>');
  });

  it('tunes the rules with clippy-a11y-validator.config.ts in the working directory', async () => {
    const config = writeConfig('export default { maxHeadingLength: 10 };');
    const { stdout } = await execute([FIXTURE, '--skip', 'section'], { cwd: join(config, '..') });

    expect(stdout).toContain('info: HEADING_SHOULD_NOT_BE_TOO_LONG');
  });

  it('accepts a bold lead that matches the selector from --config', async () => {
    const config = writeConfig('export default { leadParagraphSelector: ".lead" };');
    const page = join(config, '..', 'lead.html');
    writeFileSync(page, '<h1>Titel</h1><p class="lead"><b>Kort en krachtig.</b></p>');
    const [standard, tuned] = await Promise.all([run(page), run(page, '--config', config)]);

    expect(standard.stdout).toContain('info: PARAGRAPH_SHOULD_NOT_RESEMBLE_HEADING');
    expect(tuned.stdout).not.toContain('PARAGRAPH_SHOULD_NOT_RESEMBLE_HEADING');
  });

  it('refuses a --config that does not exist', async () => {
    const { code, stderr } = await run(FIXTURE, '--config', join(FIXTURE_DIRECTORY, 'missing.config.ts'));

    expect(stderr).toBe(`Could not read ${join(FIXTURE_DIRECTORY, 'missing.config.ts')}.\n`);
    expect(code).toBe(2);
  });

  it('refuses a --config that does not load', async () => {
    const config = writeConfig('export default {');
    const { code, stderr } = await run(FIXTURE, '--config', config);

    expect(stderr).toContain(`Could not load ${config}: `);
    expect(code).toBe(2);
  });

  it.each([
    ['export const maxHeadingLength = 10;', 'expects a default export of an object of settings.'],
    ['export default [10];', 'expects a default export of an object of settings.'],
    ['export default { maxLength: 10 };', 'has an unknown setting: maxLength.'],
  ])('refuses the config %s', async (source, message) => {
    const config = writeConfig(source);
    const { code, stderr } = await run(FIXTURE, '--config', config);

    expect(stderr).toBe(`${config} ${message}\n`);
    expect(code).toBe(2);
  });

  it.each([
    ['export default { leadParagraphSelector: 1 };', 'leadParagraphSelector', 'expects a CSS selector.'],
    ['export default { leadParagraphSelector: "" };', 'leadParagraphSelector', 'expects a CSS selector.'],
    ['export default { leadParagraphSelector: "[[nonsense" };', 'leadParagraphSelector', 'expects a CSS selector.'],
    ['export default { maxHeadingLength: "lang" };', 'maxHeadingLength', 'expects a positive whole number.'],
    ['export default { topHeadingLevel: 7 };', 'topHeadingLevel', 'expects a whole number from 1 to 6.'],
    ['export default { topHeadingLevel: 2.5 };', 'topHeadingLevel', 'expects a whole number from 1 to 6.'],
  ])('refuses the config %s', async (source, setting, message) => {
    const config = writeConfig(source);
    const { code, stderr } = await run(FIXTURE, '--config', config);

    expect(stderr).toBe(`${setting} in ${config} ${message}\n`);
    expect(code).toBe(2);
  });

  it('exits with 0 when every issue found has info severity', async () => {
    const { code, stdout } = await run(FIXTURE, '--skip', 'section');

    expect(stdout).toContain('info: PARAGRAPH_SHOULD_NOT_BE_EMPTY');
    expect(stdout).not.toMatch(/^(error|warning):/m);
    expect(code).toBe(0);
  });

  it('exits with 1 on warnings, unless --allow-warnings is given', async () => {
    const [strict, allowed] = await Promise.all([
      run(FIXTURE, '--skip', 'section:last-of-type'),
      run(FIXTURE, '--skip', 'section:last-of-type', '--allow-warnings'),
    ]);

    expect(strict.stdout).toContain('warning: PARAGRAPH_SHOULD_NOT_BE_ENTIRELY_BOLD');
    expect(strict.stdout).not.toMatch(/^error:/m);
    expect(strict.code).toBe(1);
    expect(allowed.code).toBe(0);
  });

  it('still exits with 1 on errors when --allow-warnings is given', async () => {
    const { code, stdout } = await run(FIXTURE, '--allow-warnings');

    expect(stdout).toMatch(/^error:/m);
    expect(code).toBe(1);
  });

  it('refuses a --skip that is not a valid CSS selector', async () => {
    const { code, stderr } = await run(FIXTURE, '--skip', '[[nonsense');

    expect(stderr).toContain('[[nonsense is not a valid CSS selector.');
    expect(stderr).not.toContain('at UtilityScript');
    expect(code).toBe(2);
  });

  it('refuses a --root that is not a valid CSS selector', async () => {
    const { code, stderr } = await run(FIXTURE, '--root', 'section', '--root', '[[nonsense');

    expect(stderr).toBe('[[nonsense is not a valid CSS selector.\n');
    expect(code).toBe(2);
  });

  it('refuses a directory without HTML documents', async () => {
    const { code, stderr } = await run(fileURLToPath(new URL('../src/utils', import.meta.url)));

    expect(stderr).toContain('No HTML files found in');
    expect(code).toBe(2);
  });

  it('refuses a file that is not HTML', async () => {
    const { code, stderr } = await run(fileURLToPath(new URL('./index.ts', import.meta.url)));

    expect(stderr).toContain('is not an HTML file — expected .htm or .html.');
    expect(code).toBe(2);
  });

  it('refuses a file that does not exist', async () => {
    const { code, stderr } = await run(fileURLToPath(new URL('./fixtures/absent.html', import.meta.url)));

    expect(stderr).toContain('Could not read');
    expect(code).toBe(2);
  });
});
