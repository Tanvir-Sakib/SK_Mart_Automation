import { exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs';

const run = promisify(exec);

async function main() {
  console.log('Running Playwright with JSON reporter...');

  let stdout = '';
  let stderr = '';
  try {
    const res = await run('npx playwright test --reporter=json');
    stdout = res.stdout || '';
    stderr = res.stderr || '';
    if (stderr) console.error('Playwright stderr:', stderr);
  } catch (err) {
    // Playwright may exit non-zero when there are test failures; extract stdout from error
    stdout = err.stdout || '';
    stderr = err.stderr || (err.message || '');
    if (stderr) console.error('Playwright stderr:', stderr);
  }

  const out = (stdout || '').trim();
  fs.writeFileSync('test-report-raw.txt', out || stderr || '', 'utf8');
  if (!out) {
    console.error('No JSON output from Playwright. See test-report-raw.txt for details.');
    process.exit(1);
  }

  let data;
  try {
    data = JSON.parse(out);
  } catch (e) {
    const firstBrace = out.indexOf('{');
    const jsonPart = firstBrace >= 0 ? out.slice(firstBrace) : out;
    data = JSON.parse(jsonPart);
  }

  // Recursively collect test entries from Playwright JSON structure
  const tests = [];
  function collect(node, parentFile) {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) {
      node.forEach(n => collect(n, parentFile));
      return;
    }
    if (node.tests && Array.isArray(node.tests)) {
      for (const t of node.tests) {
        tests.push({ test: t, file: node.file || parentFile || node.suite || null });
      }
    }
    if (node.suites && Array.isArray(node.suites)) node.suites.forEach(s => collect(s, node.file || parentFile));
    if (node.entries && Array.isArray(node.entries)) node.entries.forEach(e => collect(e, node.file || parentFile));
    if (node.specs && Array.isArray(node.specs)) node.specs.forEach(s => collect(s, node.file || parentFile));
    for (const key of Object.keys(node)) {
      if (['tests', 'suites', 'entries', 'specs'].includes(key)) continue;
      collect(node[key], parentFile);
    }
  }

  collect(data, null);

  const failures = [];
  for (const entry of tests) {
    const t = entry.test;
    if (t && (t.status === 'failed' || (t.results && t.results.some(r => r.status === 'failed')))) {
      const failedResult = t.results && t.results.find(r => r.status === 'failed');
      const errObj = failedResult?.error || t.err || failedResult?.errors?.[0] || null;
      failures.push({
        file: entry.file || t.file || null,
        title: t.title,
        location: (errObj && (errObj.stack || errObj.message)) || t.location || '',
        error: (errObj && (errObj.message || JSON.stringify(errObj))) || t.err || '',
        annotations: t.annotations || [],
        attachments: (failedResult && failedResult.attachments) || t.attachments || []
      });
    }
  }

  const report = [];
  report.push('# Playwright Test Failure Report\n');
  report.push(`Generated: ${new Date().toISOString()}\n`);
  report.push(`Total failures: ${failures.length}\n`);

  for (const f of failures) {
    report.push('---\n');
    report.push(`**Test:** ${f.title}\n`);
    report.push(`**File:** ${f.file}\n`);
    report.push('**Error:**\n\n```\n' + String(f.error) + '\n```\n');
    if (f.location) {
      report.push('**Location / Stack:**\n\n```\n' + String(f.location) + '\n```\n');
    }
    if (f.attachments && f.attachments.length) {
      report.push('**Attachments:**\n');
      for (const a of f.attachments) {
        report.push(`- ${a.name || a.path || a.contentType || JSON.stringify(a)}`);
        report.push('\n');
      }
    }
  }

  const md = report.join('\n');
  fs.writeFileSync('test-report.md', md, 'utf8');
  fs.writeFileSync('test-report.json', JSON.stringify(failures, null, 2), 'utf8');
  console.log('Wrote test-report.md and test-report.json');
}