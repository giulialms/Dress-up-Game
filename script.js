function setItem(category, filename) {
  const img = document.getElementById(category);
  img.src = `assets/${category}/${filename}`;
}
function removeItem(category) {
  const img = document.getElementById(category);
  img.src = "";
}
function addAccessory(layer, filename) {
  const container = document.getElementById(layer);

  const img = document.createElement('img');
  img.src = `assets/accessories/${filename}`;
  img.dataset.name = filename;

  container.appendChild(img);
}

function showPanel(panelId) {
  // remove active from all panels
  document.querySelectorAll('.panel').forEach(panel => {
    panel.classList.remove('active');
  });

  // remove active from all tabs
  document.querySelectorAll('.tab').forEach(tab => {
    tab.classList.remove('active');
  });

  // activate selected panel
  document.getElementById(panelId).classList.add('active');

  // activate matching tab
  document
    .querySelector(`.tab[data-panel="${panelId}"]`)
    .classList.add('active');
}
function toggleAccessory(layerId, filename) {
  const container = document.getElementById(layerId);

  // check if this accessory is already added
  const existing = container.querySelector(`img[data-name="${filename}"]`);
  if (existing) {
    existing.remove();
  } else {
    const img = document.createElement('img');
    
    // pick folder based on layerId
    let folder = '';
    if (layerId === 'accessories1') folder = 'accessories1';
    else if (layerId === 'accessories2') folder = 'accessories2';
    
    img.src = `assets/${folder}/${filename}`;  // use correct folder
    img.dataset.name = filename;
    container.appendChild(img);
  }
}

function clearAccessories(layer) {
  document.getElementById(layer).innerHTML = '';
}

showPanel('hair-panel');

