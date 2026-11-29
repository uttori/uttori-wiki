import test from 'ava';
import MarkdownItRenderer from '../../../dist/plugins/renderer-markdown-it.js';

const config = MarkdownItRenderer.extendConfig({ markdownIt: { uttori: { selfHostedMediaOrigin: 'https://wiki.example' } } });
const render = (source) => MarkdownItRenderer.render(source, config);

test('site configuration must supply an absolute HTTP(S) origin when enabling media', (t) => {
  const validate = (origin) => MarkdownItRenderer.validateConfig({
    [MarkdownItRenderer.configKey]: MarkdownItRenderer.extendConfig({ markdownIt: { uttori: { selfHostedMediaOrigin: origin } } }),
  });
  t.notThrows(() => validate('https://wiki.example'));
  t.throws(() => validate('/wiki'), { message: /absolute HTTP\(S\) URL/ });
  t.throws(() => validate('file:///tmp/wiki'), { message: /absolute HTTP\(S\) URL/ });
});

test('self-hosted media renders as Markdown tokens with native controls and accessible labels', (t) => {
  const frame = '<iframe title="Viewer &amp; controls" src="/view?a=1&amp;b=2"></iframe>';
  const audio = '<audio class="player" aria-label="Listen" src="clips/demo.ogg" />';
  t.is(render('A ' + frame + ' and ' + audio + '.'), '<p>A <iframe title="Viewer &amp; controls" src="/view?a=1&amp;b=2" loading="lazy"></iframe> and <audio class="player" aria-label="Listen" src="clips/demo.ogg" controls="" preload="none"></audio>.</p>');
  t.true(MarkdownItRenderer.parse(frame, config)[1].children.some(token => token.type === 'iframe_open'));
  t.true(render('<iframe\nsrc="https://wiki.example:443/other"\nsandbox=""></iframe>').includes(' sandbox=""'));
  t.true(render('<audio src="/sound" controls preload="metadata"></audio>').includes('preload="metadata"'));
  t.true(render('<iframe src="/reader" title="A &quot;quote&quot; > text"></iframe>').includes('title="A &quot;quote&quot; &gt; text"'));
});

test('foreign sources, unsupported attributes and incomplete elements stay inert', (t) => {
  for (const src of ['https://outside.example/', '//outside.example/x', 'http://wiki.example/x', 'https://wiki.example:123/x', 'data:text/plain,hello', 'blob:https://wiki.example/id', '', String.raw`/\\outside.example/`]) {
    t.false(render('<iframe src="' + src + '"></iframe>').includes('<iframe'), src);
  }
  for (const source of [
    '<iframe src="/one" src="/two"></iframe>', '<iframe src="/one" srcdoc="text"></iframe>',
    '<iframe src="/one" onload="unused"></iframe>', '<iframe title="src=pretend"></iframe>',
    '<audio src="/clip">', '<audio src="/clip"></iframe>', '<script>text</script>',
  ]) t.true(render(source).includes('&lt;'), source);
});

test('examples, ordinary raw HTML and wikis without the opt-in retain their rendering', (t) => {
  const frame = '<iframe src="/model"></iframe>';
  t.is(render('\x60' + frame + '\x60'), '<p><code>&lt;iframe src=&quot;/model&quot;&gt;&lt;/iframe&gt;</code></p>');
  t.false(render('\x60\x60\x60html\n' + frame + '\n\x60\x60\x60').includes('<iframe'));
  t.false(render('\\' + frame).includes('<iframe'));
  t.false(MarkdownItRenderer.render(frame).includes('<iframe'));
  t.is(render('<em>literal</em>'), '<p>&lt;em&gt;literal&lt;/em&gt;</p>');
});
