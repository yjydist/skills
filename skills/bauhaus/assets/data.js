// Sample monthly output in GWh. The plot, summary, table and export share one dataset.
const sourceNames = ['Gas', 'Solar', 'Wind'];
const output = {
  2023: [
    [45, 39, 33, 21, 28, 18, 23, 16, 21, 27, 38, 51],
    [ 6,  8, 14, 23, 24, 29, 39, 31, 26, 19, 12,  7],
    [50, 52, 43, 41, 37, 40, 46, 43, 50, 58, 69, 77]
  ],
  2024: [
    [41, 26, 19, 17, 11, 16,  7, 12, 15, 30, 39, 44],
    [ 6, 12, 25, 34, 43, 55, 61, 50, 37, 23, 14,  9],
    [72, 69, 55, 35, 31, 38, 53, 55, 62, 68, 74, 91]
  ],
  2025: [
    [32, 23, 15,  9,  8, 10, 14, 10, 16, 24, 37,  46],
    [ 9, 14, 23, 33, 49, 66, 76, 57, 42, 29, 12,   8],
    [84, 57, 44, 28, 34, 41, 61, 70, 56, 73, 119, 134]
  ]
};
const narrow = matchMedia('(max-width: 58rem)');
const months = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
const find = selector => document.querySelector(selector);
const sum = values => values.reduce((a, b) => a + b, 0);
const swatch = name => '<i aria-hidden="true" class="key ' + name.toLowerCase() + '"></i>';

function render() {
  const year = find('.period [aria-pressed=true]').textContent;
  const share = find('#share').getAttribute('aria-pressed') === 'true';
  const sources = output[year];
  const totals = months.map((_, i) => sum(sources.map(values => values[i])));
  const annual = sum(totals);
  const unit = share ? '%' : 'GWh';
  const values = sources.map(row => row.map((v, i) => share ? 100 * v / totals[i] : v));

  find('#year').textContent = year + ' total';
  find('#total').textContent = annual.toLocaleString('en-US');
  const peak = Math.max(...totals);
  find('#peak').textContent = `Peak output in ${months[totals.indexOf(peak)]} · ${peak} GWh`;
  find('.sources tbody').innerHTML = sourceNames.map((name, i) => {
    const amount = sum(sources[i]);
    return `<tr><th scope="row">${swatch(name)}${name}</th><td>${amount}</td><td>${(100 * amount / annual).toFixed(1)}%</td></tr>`;
  }).join('');

  plot(values, totals, share);

  find('#details').textContent = `Monthly ${share ? 'share' : 'output'} · ${unit}`;
  const rows = values.map((row, i) => [sourceNames[i], ...row.map(v => share ? v.toFixed(1) : v)]);
  if (!share) rows.push(['Total', ...totals]);
  showTable(rows);

  const csv = [[`Source (${year} ${unit})`, ...months], ...rows].map(row => row.join(',')).join('\r\n');
  find('#download').download = `gridline-${year}-${share ? 'share' : 'gwh'}.csv`;
  find('#download').href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);
}

function plot(values, totals, share) {
  // Keep the same zero baseline and upper bound for every year.
  const max = share ? 100 : 200;
  find('.plot').innerHTML = [0, 25, 50, 75, 100].map(t =>
    `<div class="tick" style="bottom:${t}%"><span>${t * max / 100}${share ? '%' : ''}</span></div>`
  ).join('') + months.map((month, i) => {
    const bars = values.map((row, j) =>
      `<i class="${sourceNames[j].toLowerCase()}" style="height:${100 * row[i] / max}%"></i>`
    ).join('');
    const label = share ? '' : `<b style="bottom:${100 * totals[i] / max}%">${totals[i]}</b>`;
    const number = String(i + 1).padStart(2, '0');
    return `<div class="column">${label}${bars}<span class="month" data-name="${month}" data-number="${number}"></span></div>`;
  }).join('');
}

// Transpose for phone screens so exact values stay visible together.
function showTable(rows) {
  const matrix = [['Source', ...months], ...rows];
  const [head, ...body] = narrow.matches
    ? matrix[0].map((_, i) => matrix.map(row => row[i]))
    : matrix;
  if (narrow.matches) head[0] = 'Month';
  const label = name => sourceNames.includes(name) ? swatch(name) + name : name;
  find('.data').innerHTML = '<thead><tr>' + head.map((name, i) =>
    `<th scope="col" class="${i ? 'number' : ''}">${label(name)}</th>`
  ).join('') + '</tr></thead><tbody>' + body.map(([name, ...cells]) =>
    `<tr class="${name === 'Total' ? 'sum' : ''}"><th scope="row">${label(name)}</th>` +
    cells.map((v, i) => `<td class="number ${head[i + 1] === 'Total' ? 'sum' : ''}">${v}</td>`).join('') + '</tr>'
  ).join('') + '</tbody>';
}

document.querySelectorAll('[role="group"] button').forEach(button => {
  button.addEventListener('click', () => {
    button.parentElement.querySelector('[aria-pressed=true]').setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-pressed', 'true');
    render();
  });
});
narrow.addEventListener('change', render);
render();
