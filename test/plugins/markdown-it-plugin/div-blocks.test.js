import test from 'ava';
import MarkdownItRenderer from '../../../dist/plugins/renderer-markdown-it.js';

const config = MarkdownItRenderer.extendConfig({ markdownIt: { uttori: { allowedDivClasses: ['note', 'wide'] } } });
const render = (source) => MarkdownItRenderer.render(source, config);

test('divs are opt-in and leave the native raw HTML mode alone', (t) => {
  const source = '<div class="note">**note**</div>';
  t.false(MarkdownItRenderer.render(source).includes('<div'));
  t.false(MarkdownItRenderer.render(source, { markdownIt: { uttori: { allowedDivClasses: [] } } }).includes('<div'));
  t.is(MarkdownItRenderer.render(source, { markdownIt: { ...config.markdownIt, html: true } }), source);
  const validate = (allowedDivClasses) => MarkdownItRenderer.validateConfig({
    [MarkdownItRenderer.configKey]: MarkdownItRenderer.extendConfig({ markdownIt: { uttori: { allowedDivClasses } } }),
  });
  t.notThrows(() => validate(['note', 'side-bar', 'item_2']));
  for (const invalid of ['note', [''], ['note wide'], [true]]) {
    t.throws(() => validate(invalid), { message: /allowedDivClasses/ });
  }
});

test('nested wrappers keep Markdown, image options and document-wide references', (t) => {
  const source = [
    'Before',
    '<div class="note  wide">',
    '<div class=\'note\'>**Read** [![A & B](/image.png)][full]</div>',
    '',
    'After the image.',
    '</div>',
    'After',
    '',
    '[full]: /full',
  ].join('\n');
  t.is(render(source), [
    '<p>Before</p>',
    '<div class="note wide">',
    '<div class="note">',
    '<p><strong>Read</strong> <a href="/full"><img src="/image.png" alt="A &amp; B" loading="lazy"></a></p>',
    '</div>',
    '<p>After the image.</p>',
    '</div>',
    '<p>After</p>',
  ].join('\n'));
  const tokens = MarkdownItRenderer.parse(source, config);
  t.deepEqual(tokens.filter(token => token.tag === 'div').map(token => [token.type, token.level]), [
    ['div_open', 0], ['div_open', 1], ['div_close', 1], ['div_close', 0],
  ]);
  t.is(tokens.find(token => token.content.startsWith('**Read**')).level, 3);
});

test('all classes must be allowed and no other attributes get through', (t) => {
  for (const attributes of [
    '', 'class="other"', 'class="wide other"', 'class="Note"', 'class=note',
    'id="note"', 'class="note" class="wide"', 'class="note" onclick="x()"', 'style="color:red" class="note"',
  ]) {
    const html = render('<div ' + attributes + '>\nHello\n</div>');
    t.false(html.includes('<div'), attributes);
    t.true(html.includes('&lt;/div&gt;'), attributes);
  }
  const nested = render('<div class="note">\n<div class="other">\ntext\n</div>\nstill inside\n</div>');
  t.true(nested.endsWith('&lt;/div&gt;</p>\n<p>still inside</p>\n</div>'));
  t.true(render('<div class="note"><script>text</script></div>').includes('&lt;script&gt;'));
});

test('literal examples, unmatched tags and different Markdown containers do not pair', (t) => {
  const open = '<div class="note">';
  for (const source of [
    open + '\ntruncated', '</div>', 'prefix ' + open + 'text</div>', '\\' + open + '\n</div>',
    '\x60' + open + '\x60\n</div>', '    ' + open + '\n    </div>', '~~~html\n' + open + '\n</div>\n~~~',
    open + '\n~~~\n</div>\n~~~', '> ' + open + '\n\n</div>', '- ' + open + '\n- </div>',
  ]) {
    const html = render(source);
    t.false(html.includes('<div'), source);
    t.false(html.includes('</div>'), source);
  }
  t.is(render(open + '\n~~~\n</div>\n~~~\n</div>'), open + '\n<pre><code>&lt;/div&gt;\n</code></pre>\n</div>');
});
