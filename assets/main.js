const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
if (toggle && navigation) {
  const close = () => { toggle.setAttribute('aria-expanded', 'false'); navigation.classList.remove('open'); };
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    navigation.classList.toggle('open', !expanded);
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { close(); toggle.focus(); } });
  document.addEventListener('click', event => { if (!event.target.closest('.header')) close(); });
  navigation.addEventListener('click', event => { if (event.target.closest('a')) close(); });
  window.matchMedia('(min-width: 981px)').addEventListener('change', close);
}

// The overview map is entirely local. Only the route link opens Google Maps.
const practiceMap = document.querySelector('.practice-map');
if (practiceMap) {
  const locations = {
    'doktershuis': { name: 'Doktershuis - Antwerpen', street: 'Mechelsesteenweg 199', city: '2018 Antwerpen' },
    'centrum-antwerpen': { name: 'Gynaecologisch Centrum - Antwerpen', street: 'Belgiëlei 158', city: '2018 Antwerpen' },
    'schilde': { name: 'Gynaecologisch Centrum - Schilde', street: 'Heidedreef 59', city: '2970 Schilde' },
    'monica': { name: 'AZ Monica - Deurne', street: 'Florent Pauwelslei 1', city: '2100 Antwerpen' }
  };
  const controls = practiceMap.querySelectorAll('[data-map-location]');
  const name = practiceMap.querySelector('#map-name');
  const address = practiceMap.querySelector('#map-address');
  const route = practiceMap.querySelector('#map-route');
  function selectLocation(key) {
    const location = locations[key];
    if (!location) return;
    controls.forEach(control => {
      const selected = control.dataset.mapLocation === key;
      control.classList.toggle('is-selected', selected);
      control.setAttribute('aria-pressed', String(selected));
    });
    name.textContent = location.name;
    address.replaceChildren(document.createTextNode(location.street), document.createElement('br'), document.createTextNode(location.city));
    route.href = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(location.street + ', ' + location.city);
    route.setAttribute('aria-label', 'Plan je route naar ' + location.name);
  }
  controls.forEach(control => control.addEventListener('click', () => selectLocation(control.dataset.mapLocation)));
}
