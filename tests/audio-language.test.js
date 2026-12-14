const test = require('node:test');
const assert = require('node:assert/strict');
const { classifyAudioType } = require('../dist/utils/audio-language');

test('only classifies dub servers with explicit English audio metadata', () => {
  for (const language of ['en', 'eng', 'English', 'en-US', 'en_GB']) {
    assert.equal(classifyAudioType('Dub', language), 'dub', language);
  }
  for (const language of [undefined, '', 'dub', 'ja', 'es']) {
    assert.equal(classifyAudioType('Dub', language), null, String(language));
  }
});

test('keeps sub and raw group classification independent of dub metadata', () => {
  assert.equal(classifyAudioType('Sub'), 'sub');
  assert.equal(classifyAudioType('Raw'), 'raw');
});
