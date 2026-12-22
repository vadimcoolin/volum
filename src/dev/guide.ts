const grid = document.querySelector<HTMLElement>('.overlay')!;
const toggle = document.querySelector<HTMLButtonElement>('.grid-toggle')!;
toggle.addEventListener('click', () => {
  grid.hidden = !grid.hidden;
  toggle.setAttribute('aria-pressed', String(!grid.hidden));
});

const samples = Array.from(document.querySelectorAll<HTMLElement>('.specimen'));
const originals = samples.map(sample => sample.textContent);
const reset = document.querySelector<HTMLButtonElement>('.reset-samples')!;
for (const sample of samples) {
  sample.addEventListener('input', () => {
    reset.disabled = false;
  });
}

reset.addEventListener('click', () => {
  samples.forEach((sample, i) => { sample.textContent = originals[i]; });
  reset.disabled = true;
});

const filters = document.querySelectorAll<HTMLButtonElement>('[data-filter]');
const categories = document.querySelectorAll<HTMLElement>('[data-category]');
for (const filter of filters) {
  filter.addEventListener('click', () => {
    const choice = filter.dataset.filter;
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === filter)));
    categories.forEach(group => {
      group.hidden = choice !== 'All' && group.dataset.category !== choice;
    });
    updateMetrics();
  });
}

function updateMetrics() {
  const ruler = document.querySelector<HTMLElement>('.ruler')!;
  const inset = Math.round(ruler.getBoundingClientRect().left);
  const gutter = Math.round(parseFloat(getComputedStyle(ruler).columnGap));
  document.querySelector('#grid-values')!.textContent = `${inset}px margins · ${gutter}px gutters`;
  for (const bar of document.querySelectorAll<HTMLElement>('.space-roles i')) {
    bar.nextElementSibling!.textContent = Math.round(bar.getBoundingClientRect().width) + 'px';
  }
  for (const sample of samples) {
    const css = getComputedStyle(sample);
    const round = (value: string) => Math.round(parseFloat(value) * 10) / 10;
    const tracking = css.letterSpacing === 'normal' ? 0 : round(css.letterSpacing);
    const width = css.fontStretch === 'normal' ? '100%' : css.fontStretch;
    const metrics = sample.closest('article')!.querySelector('.metrics')!;
    metrics.textContent = [
      `${round(css.fontSize)} / ${round(css.lineHeight)} px`,
      `${css.fontWeight} wght`, `${width} wdth`, `${tracking} px tracking`
    ].join('  ·  ');
  }
}
updateMetrics();
window.addEventListener('resize', updateMetrics);

// Compare weights and sizes in all specimens. Spacing applies to the iframe only.
const blockChoice = document.querySelector<HTMLSelectElement>('#preview-block')!;
const preview = document.querySelector<HTMLIFrameElement>('.type-stage iframe')!;
const widthChoice = document.querySelector<HTMLSelectElement>('#preview-width')!;
const controls = document.querySelectorAll<HTMLElement>('[data-setting]');
const sampleAreas = document.querySelectorAll<HTMLElement>('[data-category], .button-set');

function updatePreview() {
  const root = preview.contentDocument?.documentElement;
  if (!root) return;
  root.querySelectorAll<HTMLElement>('[data-example]').forEach(block => {
    block.hidden = blockChoice.value !== 'all' && block.dataset.example !== blockChoice.value;
  });
  root.dataset.theme = document.documentElement.dataset.theme || '1';
  for (const group of controls) {
    const key = group.dataset.setting!;
    const value = group.querySelector<HTMLElement>('[aria-pressed="true"]')!.dataset.value!;
    root.dataset[key] = value;
    if (key !== 'spacing') sampleAreas.forEach(area => { area.dataset[key] = value; });
  }
  updateMetrics();
}

blockChoice.addEventListener('change', () => {
  updatePreview();
  document.querySelector('#compare')!.scrollIntoView({ block: 'start' });
});
for (const group of controls) {
  const choices = group.querySelectorAll('button');
  for (const button of choices) {
    button.addEventListener('click', () => {
      choices.forEach(choice => choice.setAttribute('aria-pressed', String(button === choice)));
      updatePreview();
    });
  }
}

const widthRange = document.querySelector<HTMLInputElement>('#width-range')!;
const customWidth = widthChoice.querySelector<HTMLOptionElement>('[value="custom"]')!;
const presets = new Set(Array.from(widthChoice.options, option => option.value));

function setWidth(pixels: number) {
  const value = String(pixels);
  preview.style.width = pixels ? value + 'px' : '100%';
  if (!presets.has(value)) customWidth.textContent = value + 'px';
  widthChoice.value = presets.has(value) ? value : 'custom';
  widthRange.value = pixels ? value : String(preview.clientWidth);
}

widthRange.addEventListener('input', () => setWidth(Number(widthRange.value)));
widthChoice.addEventListener('change', () => setWidth(Number(widthChoice.value)));
window.addEventListener('resize', () => {
  if (widthChoice.value === '0') widthRange.value = String(preview.clientWidth);
});
setWidth(document.documentElement.clientWidth < 390 ? 0 : Number(widthChoice.value));

const heightObserver = new ResizeObserver(([entry]) => {
  preview.height = String(Math.ceil(entry.contentRect.height));
});
function connectPreview() {
  const main = preview.contentDocument?.querySelector('main');
  if (!main) return;
  heightObserver.disconnect();
  heightObserver.observe(main);
  updatePreview();
}
preview.addEventListener('load', connectPreview);
connectPreview();
new MutationObserver(updatePreview).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ['data-theme'],
});
