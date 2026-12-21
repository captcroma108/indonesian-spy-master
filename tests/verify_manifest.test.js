const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');

test('curriculum_data.js has 30 days with valid sectors, items, and relative paths', () => {
  const days = require(path.join(ROOT, 'curriculum_data.js'));
  assert.equal(Array.isArray(days), true);
  assert.equal(days.length, 30);

  days.forEach((d, idx) => {
    assert.equal(d.day, idx + 1, `Day number mismatch at index ${idx}`);
    assert.ok(d.title && d.phase && d.tape, `Missing metadata on day ${d.day}`);
    assert.ok(Array.isArray(d.sectors) && d.sectors.length >= 1, `Day ${d.day} should have at least 1 sector`);

    if (Array.isArray(d.studyMaterial)) {
      for (const sm of d.studyMaterial) {
        assert.ok(!sm.path.startsWith('/pdf/'), `Day ${d.day} studyMaterial has legacy /pdf/ path: ${sm.path}`);
      }
    }

    for (const sec of d.sectors) {
      assert.ok(Array.isArray(sec.items) && sec.items.length >= 1, `Day ${d.day} sector "${sec.title}" should have at least 1 item`);
      for (const it of sec.items) {
        assert.ok(it.indo && it.hi && it.en && it.hook, `Incomplete item in day ${d.day}`);
        assert.ok(it.audio.startsWith('native_audio/'), `Item audio should be relative native_audio/: ${it.audio}`);
      }
    }
  });
});

test('pimsleur_suite_data.js has lessons 1..30 with complete sections', () => {
  const suite = require(path.join(ROOT, 'pimsleur_suite_data.js'));
  for (let i = 1; i <= 30; i++) {
    const lesson = suite[String(i)];
    assert.ok(lesson, `Missing Pimsleur lesson ${i}`);
    assert.ok(lesson.title && lesson.audio, `Missing title/audio in lesson ${i}`);
    assert.ok(Array.isArray(lesson.dialogue), `Missing dialogue in lesson ${i}`);
    assert.ok(Array.isArray(lesson.flashcards), `Missing flashcards in lesson ${i}`);
    assert.ok(Array.isArray(lesson.quickMatch), `Missing quickMatch in lesson ${i}`);
    assert.ok(Array.isArray(lesson.readingSet), `Missing readingSet in lesson ${i}`);
  }
});

test('audio_manifest.json contains valid relative paths that exist on disk', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'audio_manifest.json'), 'utf8'));
  assert.ok(Array.isArray(manifest) && manifest.length > 500);
  for (const relPath of manifest) {
    assert.ok(relPath.startsWith('native_audio/'), `Manifest entry must start with native_audio/: ${relPath}`);
    assert.ok(fs.existsSync(path.join(ROOT, relPath)), `Missing audio file on disk: ${relPath}`);
  }
});

test('manifest.json uses relative start_url and existing icons', () => {
  const pwa = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));
  assert.equal(pwa.start_url, './');
  for (const icon of pwa.icons) {
    assert.ok(fs.existsSync(path.join(ROOT, icon.src)), `Missing PWA icon: ${icon.src}`);
  }
});

test('gaul_data.js has 4 modules and 30 days of 100 casual Indonesian phrases each', () => {
  const gaul = require(path.join(ROOT, 'gaul_data.js'));
  assert.equal(Array.isArray(gaul), true);
  assert.equal(gaul.length, 4);
  for (const cat of gaul) {
    assert.ok(cat.id && cat.title && Array.isArray(cat.items) && cat.items.length >= 8);
    for (const it of cat.items) {
      assert.ok(it.casual && it.formal && it.hi && it.en && it.hiMeaning && it.tip && it.example);
    }
  }
  assert.ok(Array.isArray(gaul.days30) && gaul.days30.length === 30, 'Expected 30 days in gaul_data.js');
  gaul.days30.forEach((d, idx) => {
    assert.equal(d.day, idx + 1);
    assert.ok(d.phase && d.title && d.focus && Array.isArray(d.sectors) && d.sectors.length === 5);
    const total = d.sectors.reduce((acc, s) => acc + s.items.length, 0);
    assert.equal(total, 100, `Expected 100 phrases on Gaul Day ${d.day}`);
    for (const s of d.sectors) {
      assert.equal(s.items.length, 20);
      for (const p of s.items) {
        assert.ok(p.casual && p.formal && p.hi && p.en && p.hiMeaning && p.example);
      }
    }
  });
});
