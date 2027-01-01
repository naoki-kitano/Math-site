import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {loadContent} from '../scripts/content-module.mjs';
import {loadDisplay,loadOperations} from '../scripts/test-display-module.mjs';

const {lessons} = await loadContent('lessons');
const {operationAnchor,operationOpening} = await loadContent('../lib/lesson-operation');
const {lessonOperations} = await loadOperations();
const {MathText} = await loadDisplay('MathText');
test('each published lesson has an authored operation or an existing demonstration', () => {
  assert.deepEqual(Object.keys(lessonOperations).sort(), lessons.map(lesson => lesson.slug).sort());
});
test('the text sent ahead of a drawing gives exactly its own starting conditions', () => {
  for (const [slug, scene] of Object.entries(lessonOperations)) {
    const opening = operationOpening(scene);
    if (scene === 'existing') {
      assert.equal(opening, undefined, slug);
      continue;
    }
    assert.deepEqual(opening, {title:scene.title, frames:[scene.frames[0]]}, slug);
    assert.deepEqual(JSON.parse(JSON.stringify(opening)), opening, slug);
  }
});
test('a link to the operation never opens an unrelated prerequisite supplement', () => {
  for (const lesson of lessons) {
    assert.ok(!lesson.supplements.some(s => s.id === operationAnchor), lesson.slug);
  }
});
test('the four score labels show the new counts after the scores have been shared equally', () => {
  const scoresAt = t => Array.from(
    renderToStaticMarkup(lessonOperations['mb-expectation'].draw(t)).matchAll(/<annotation encoding="application\/x-tex">(\d+)<\/annotation>/g),
    m => Number(m[1]),
  );
  const initial=scoresAt(0),shared=scoresAt(1);
  assert.deepEqual(initial, [0, 2, 2, 8]);
  const total=values=>values.reduce((sum,n)=>sum+n,0);
  assert.equal(total(shared),total(initial));
  assert.deepEqual(shared,initial.map(()=>total(initial)/initial.length));
});
test('operation captions and intermediate drawings render with finite coordinates', () => {
  for (const [slug, scene] of Object.entries(lessonOperations)) {
    if (scene === 'existing') continue;
    assert.ok(scene.frames.length >= 2, slug);
    for (const text of [scene.title, ...scene.frames]) {
      assert.ok(text.trim(), slug);
      assert.equal(text.split('$').length % 2, 1, slug + ' ' + text);
      assert.doesNotMatch(renderToStaticMarkup(React.createElement(MathText, {text})), /math-error|katex-error/, slug + ' ' + text);
    }
    let previous;
    let intermediate;
    for (let t=0; t<=scene.frames.length-1; t+=0.5) {
      const html = renderToStaticMarkup(scene.draw(t));
      assert.match(html, /<svg\b/, slug);
      assert.doesNotMatch(html, /math-error|katex-error|\bNaN\b|\bInfinity\b/, slug + ' at ' + t);
      if (Number.isInteger(t)) {
        assert.notEqual(html, previous, slug + ' has identical consecutive drawings at ' + t);
        if (intermediate) assert.notEqual(html, intermediate, slug + ' jumps to the end before ' + t);
        previous=html;
      } else {
        assert.notEqual(html, previous, slug + ' has no intermediate drawing at ' + t);
        intermediate=html;
      }
    }
  }
});

test('labels for a completed length, area or equation wait for the corresponding operation',()=>{
  const at=(slug,t)=>renderToStaticMarkup(lessonOperations[slug].draw(t));
  const has=(html,tex)=>html.includes(`data-tex="${tex}"`);
  const moving=at('jr-pythagoras',1.9);
  for(const area of ['a^2','b^2','c^2'])assert.equal(has(moving,area),false);
  for(const area of ['a^2','b^2'])assert.ok(has(at('jr-pythagoras',2),area));
  assert.equal(has(at('jr-signed-add',.5),'-5'),false);
  assert.ok(has(at('jr-signed-add',1),'-5'));
  assert.equal(at('m1-real-numbers',.5).split('data-tex="a="').length-1,1);
  assert.ok(has(at('m1-real-numbers',1),'100a='));
});
