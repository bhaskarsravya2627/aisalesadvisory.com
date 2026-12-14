(() => {
  const form = document.querySelector('#garage');
  const output = form.querySelector('output');
  const money = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });
  function calculate() {
    const [calls, recovered, rate, margin, slots, cost] =
      Array.from(form.querySelectorAll('input'), field => field.valueAsNumber);
    if (!form.checkValidity() || recovered > calls) {
      output.textContent = recovered > calls ? 'Recovered enquiries cannot exceed missed enquiries.' : 'Check the figures above.';
      return;
    }
    const jobs = Math.min(slots, (calls - recovered) * rate / 100);
    output.textContent = 'Estimated weekly change after costs is ' + money.format(jobs * margin - cost)
      + ' from ' + jobs.toFixed(2) + ' additional jobs per week on average.';
  }
  form.addEventListener('submit', event => { event.preventDefault(); calculate(); });
  form.addEventListener('input', calculate);
  form.addEventListener('reset', () => setTimeout(calculate, 0));
  calculate();
})();
