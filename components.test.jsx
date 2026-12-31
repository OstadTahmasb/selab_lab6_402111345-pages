import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { Navigation, Stage } from './components';

test('marks only the active page', () => {
  const html = renderToStaticMarkup(<Navigation active="release" />);
  expect(html.match(/aria-current="page"/g)).toHaveLength(1);
  expect(html).toMatch(/href="#release" aria-current="page"/);
  expect(html).toContain('href="#verify"');
  expect(html).toContain('href="#recover"');
});

test('each step displays its number, title and explanation', () => {
  const html = renderToStaticMarkup(<Stage number={2} title="Check tags">Compare both images.</Stage>);
  expect(html).toContain('02');
  expect(html).toContain('<h2>Check tags</h2>');
  expect(html).toContain('Compare both images.');
});
