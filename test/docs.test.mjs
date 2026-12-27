import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path/posix';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const root = new URL('../', import.meta.url);
const pages = new Map();
for (const dir of ['.', 'guides']) {
  for (const name of readdirSync(new URL(dir, root))) {
    if (!name.endsWith('.md')) continue;
    const file = join(dir, name);
    pages.set(file, readFileSync(new URL(file, root), 'utf8').replaceAll('\r\n', '\n'));
  }
}

test('the README leads to every guide through valid links and headings', () => {
  const reachable = new Set(['README.md']);
  for (const file of reachable) {
    const markdown = pages.get(file).replace(/```[^]*?```/g, '');
    for (const [, url] of markdown.matchAll(/(?:src|href)="([^"]*)"/g)) {
      assert.equal(new URL(url).protocol, 'https:', `Check the HTML URL in ${file}`);
    }
    for (const [, label, href] of markdown.matchAll(/\[([^\]]*)\]\(([^)]*)\)/g)) {
      assert.ok(label?.trim(), `Missing link text in ${file}`);
      assert.ok(href.trim(), `Empty link target in ${file}`);
      if (href.startsWith('https://')) {
        assert.ok(new URL(href).hostname);
        continue;
      }
      const [path, fragment] = href.split('#');
      const target = path ? join(dirname(file), path) : file;
      assert.ok(pages.has(target), `Broken link in ${file}: ${href}`);
      reachable.add(target);
      if (fragment) {
        const ids = [...pages.get(target).matchAll(/^#+ (.+)$/gm)]
          .map(([, heading]) => heading.toLowerCase().replace(/[^\p{L}\p{N} -]/gu, '').replaceAll(' ', '-'));
        assert.ok(ids.includes(fragment), `Missing heading in ${target}: ${fragment}`);
      }
    }
  }
  assert.deepEqual(reachable, new Set(pages.keys()));
});

test('JavaScript snippets parse as modules and JSON examples are valid', () => {
  const checked = new Set();
  for (const [file, markdown] of pages) {
    for (const [, language, code] of markdown.matchAll(/^```(js|json)\n([^]*?)^```$/gm)) {
      if (language === 'json') JSON.parse(code);
      else {
        const check = spawnSync(process.execPath, ['--check', '--input-type=module'], { input: code, encoding: 'utf8' });
        assert.equal(check.status, 0, `${file}: ${check.stderr}`);
      }
      checked.add(language);
    }
  }
  assert.deepEqual(checked, new Set(['js', 'json']));
});

test('the offline walkthrough prints the documented output without network access', () => {
  const guide = pages.get('guides/developer-quickstart.md');
  const code = guide.match(/^```js\n([^]*?)^```$/m)?.[1];
  const expected = guide.match(/^```text\n([^]*?)^```$/m)?.[1];
  assert.ok(code && expected, 'Missing example or expected output');
  const lines = [];
  runInNewContext(code, { console: { log: line => lines.push(line) } }, { timeout: 1000 });
  assert.equal(lines.join('\n'), expected.trimEnd());
});
