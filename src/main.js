(function(){
  const defaultPeople = [
    "Alice",
    "Bob",
    "Charlie",
    "Diana",
    "Eve",
    "Frank",
    "Grace",
    "Heidi"
  ];

  let people = defaultPeople.slice();

  const listEl = d3.select('#list');
  const resultEl = d3.select('#result');
  const namesInput = document.getElementById('namesInput');

  function render() {
    const items = listEl.selectAll('.person')
      .data(people, d => d);

    items.exit().remove();

    const enter = items.enter()
      .append('div')
      .attr('class','person')
      .text(d => d);

    items.merge(enter)
      .classed('selected', false);
  }

  function pickRandom() {
    if (!people || people.length === 0) {
      resultEl.text('No names loaded');
      return;
    }
    const idx = Math.floor(Math.random() * people.length);
    const picked = people[idx];

    listEl.selectAll('.person')
      .classed('selected', d => d === picked)
      .transition()
      .duration(250)
      .style('transform', 'scale(1.06)')
      .transition()
      .duration(200)
      .style('transform', 'scale(1)');

    resultEl.text('Picked: ' + picked);
  }

  function loadNamesFromInput() {
    const raw = namesInput.value || '';
    const lines = raw.split('\n').map(s => s.trim()).filter(Boolean);
    if (lines.length > 0) {
      people = lines;
    } else {
      people = defaultPeople.slice();
    }
    render();
    resultEl.text('');
  }

  function resetToDefault() {
    people = defaultPeople.slice();
    namesInput.value = '';
    render();
    resultEl.text('');
  }

  document.getElementById('pickBtn').addEventListener('click', pickRandom);
  document.getElementById('loadBtn').addEventListener('click', loadNamesFromInput);
  document.getElementById('resetBtn').addEventListener('click', resetToDefault);

  // initial render
  render();
})();
