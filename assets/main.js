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
  const lang = (document.documentElement.lang || 'nl').slice(0, 2);
  const city = { nl: 'Antwerpen', en: 'Antwerp', fr: 'Anvers' }[lang] || 'Antwerpen';
  const routeLabel = { nl: 'Plan je route naar ', en: 'Plan your route to ', fr: 'Planifiez votre itinéraire vers ' }[lang] || 'Plan je route naar ';
  // Display names are translated; the street/postcode used for Google Maps stays Dutch.
  const locations = {
    'doktershuis': { name: 'Doktershuis - ' + city, street: 'Mechelsesteenweg 199', postcode: '2018', town: 'Antwerpen' },
    'centrum-antwerpen': { name: 'Gynaecologisch Centrum - ' + city, street: 'Belgiëlei 158', postcode: '2018', town: 'Antwerpen' },
    'schilde': { name: 'Gynaecologisch Centrum - Schilde', street: 'Heidedreef 59', postcode: '2970', town: 'Schilde' },
    'monica': { name: 'AZ Monica - Deurne', street: 'Florent Pauwelslei 1', postcode: '2100', town: 'Antwerpen' }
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
    const shownTown = location.town === 'Antwerpen' ? city : location.town;
    address.replaceChildren(document.createTextNode(location.street), document.createElement('br'), document.createTextNode(location.postcode + ' ' + shownTown));
    route.href = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(location.street + ', ' + location.postcode + ' ' + location.town);
    route.setAttribute('aria-label', routeLabel + location.name);
  }
  controls.forEach(control => control.addEventListener('click', () => selectLocation(control.dataset.mapLocation)));
}
