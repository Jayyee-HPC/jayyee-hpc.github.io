/* Memory occupied by full-attention KV tensors, across all layers and devices. */
(() => {
  'use strict';
  const lab = document.querySelector('#lab');
  if (!lab) return;
  const get = id => lab.querySelector('#kv-' + id);
  const tokens = get('tokens'), batch = get('batch'), precision = get('precision');
  const fields = [tokens, batch];
  const labels = ['tokens per sequence', 'sequences'];
  const sampleBytes = new Map([['BF16', 2], ['FP8', 1], ['FP32', 4]]);
  const nice = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 6 });
  const full = new Intl.NumberFormat('en-US');

  function update() {
    const issues = [];
    fields.forEach((field, index) => {
      const value = field.valueAsNumber;
      const max = Number(field.max);
      const ok = Number.isSafeInteger(value) && value >= 1 && value <= max;
      field.setAttribute('aria-invalid', String(!ok));
      if (!ok) issues.push('Enter a whole number from 1 to ' + full.format(max) + ' for ' + labels[index] + '.');
    });
    const width = sampleBytes.get(precision.value);
    if (!width) issues.push('Choose a listed cache precision.');
    const error = get('error');
    error.hidden = !issues.length;
    error.textContent = issues.join(' ');
    if (issues.length) {
      get('total').textContent = '—';
      get('unit').hidden = true;
      get('detail').textContent = 'Check the inputs to see an estimate.';
      return;
    }
    const bytesPerToken = 2 * 32 * 8 * 128 * width;
    const gib = bytesPerToken * tokens.valueAsNumber * batch.valueAsNumber / 2 ** 30;
    get('total').textContent = Number.isInteger(gib) ? full.format(gib) : nice.format(gib);
    get('unit').hidden = false;
    get('detail').textContent = full.format(bytesPerToken / 1024) + ' KiB per cached token × ' +
      full.format(tokens.valueAsNumber * batch.valueAsNumber) + ' tokens across the batch';
  }

  get('fields').addEventListener('input', update);
  precision.addEventListener('change', update);
  update();
  get('example').hidden = true;
  get('fields').hidden = false;
})();
