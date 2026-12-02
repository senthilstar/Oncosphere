(() => {
  const date = document.getElementById('tec-day-zero');
  const weight = document.getElementById('tec-weight');
  const result = document.getElementById('tec-result');
  if (!date || !weight || !result) return;
  result.style.whiteSpace = 'pre-line';
  const now = new Date();
  date.value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  function render() {
    if (!date.value) { result.textContent = 'Choose a planned Day 0 date.'; return; }
    const parts = date.value.split('-').map(Number);
    const base = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2], 12));
    if (Number.isNaN(base.getTime())) { result.textContent = 'Choose a valid date.'; return; }
    const fmt = day => {
      const d = new Date(base); d.setUTCDate(d.getUTCDate() + day);
      return new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(d).replace(',', '');
    };
    const kg = Number(weight.value);
    const dose = rate => `${rate} mg/kg${weight.value && kg > 0 && Number.isFinite(kg) ? ` (${(rate * kg).toFixed(1)} mg calculated)` : ''}`;
    const rows = [
      `Day 0 · ${fmt(0)}: daratumumab.`,
      `Day 1 · ${fmt(1)}: step-up dose 1, ${dose(0.06)}; inpatient monitoring for 48 hours.`,
      `Day 3 · ${fmt(3)}: step-up dose 2, ${dose(0.3)}; inpatient monitoring for 48 hours.`,
      `Day 7 · ${fmt(7)}: first treatment dose, ${dose(1.5)}, at least 3 hours after daratumumab; stay near a facility with daily checks for 48 hours.`
    ];
    for (let week = 3; week <= 8; week++) rows.push(`Week ${week} · ${fmt(7 * (week - 1))}: ${dose(1.5)} after daratumumab (at least 15 minutes apart).`);
    for (let week = 9; week <= 23; week += 2) rows.push(`Week ${week} · ${fmt(7 * (week - 1))}: ${dose(3)} after daratumumab (at least 15 minutes apart).`);
    for (let week = 25; week <= 33; week += 4) rows.push(`Week ${week} · ${fmt(7 * (week - 1))}: ${dose(3)} after daratumumab (at least 15 minutes apart).`);
    rows.push('Continues every 4 weeks until progression or unacceptable toxicity.');
    rows.push('Step-up dose 2 may be given 2–4 days after step-up dose 1, up to 7 days for adverse reactions; the first treatment dose has the same window after step-up dose 2. Minimum gaps: 5 days for weekly, 12 days for every 2 weeks, and 25 days for every 4 weeks.');
    result.textContent = rows.join('\n');
  }
  date.addEventListener('input', render); weight.addEventListener('input', render); render();
})();
