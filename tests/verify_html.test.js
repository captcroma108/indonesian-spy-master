const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');

test('index.html inline scripts have valid JS syntax and updated references', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert.ok(html.includes('<script src="curriculum_data.js"></script>'));
  assert.ok(html.includes('<script src="pimsleur_suite_data.js"></script>'));
  assert.ok(html.includes('<script src="gaul_data.js"></script>'));
  assert.ok(html.includes('indo-vault-v5'));
  assert.ok(!html.includes('indo-vault-v3'), 'Stale cache name indo-vault-v3 found in index.html');
  assert.ok(!fs.existsSync(path.join(ROOT, 'course_30days.html')), 'Duplicate course_30days.html should be removed');

  for (const id of ['vaultProgressBar', 'srsReviewPanel', 'missionQuizPanel', 'btnAutoPlayWave', 'btnPimComplete', 'tabBtnGaul', 'gaulStage', 'gaulQuizPanel', 'gaul30DaySection', 'gaulDayDropdown', 'btnGaulDayDone', 'gaulWaveTabsList']) {
    assert.ok(html.includes(`id="${id}"`), `Missing Phase 4 element #${id} in index.html`);
  }
  assert.ok(html.includes('indo_vault_progress_v1'), 'Missing progress storage key in index.html');

  const scriptRegex = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  let count = 0;
  while ((match = scriptRegex.exec(html)) !== null) {
    count++;
    assert.doesNotThrow(() => new vm.Script(match[1]), `Syntax error in inline script #${count}`);
  }
  assert.ok(count >= 2, 'Expected at least 2 inline scripts in index.html');
});

test('sw.js has valid syntax and uses indo-vault-v5', () => {
  const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  assert.ok(sw.includes("'indo-vault-v5'"));
  assert.doesNotThrow(() => new vm.Script(sw));
});
