const slides = [
  {
    id: 'admiral', title: 'Rostov-on-Don, Admiral',
    city: 'Rostov-on-Don\nLCD admiral', area: '81 m²', time: '3.5 months',
    cost: 'Upon request', image: 'assets/1.png',
    alt: 'Two armchairs beside a full-height window with dark curtains'
  },
  {
    id: 'sochi', title: 'Sochi Thieves',
    city: 'Sochi\nThieves', area: '105 m²', time: '4 months',
    cost: 'Upon request', image: 'assets/2.png',
    alt: 'Dining area with pendant lights and a patterned feature wall'
  },
  {
    id: 'patriotic', title: 'Rostov-on-Don Patriotic',
    city: 'Rostov-on-Don\nPatriotic', area: '93 m²', time: '3 months',
    cost: 'Upon request', image: 'assets/3.png',
    alt: 'Bright living room with white shelves and a low coffee table'
  }
];

function initSlider(root, projects) {
  const links = root.querySelector('.projects__links');
  const dots = root.querySelector('.projects__dots');
  const photo = root.querySelector('.projects__photo');
  const fields = root.querySelectorAll('[data-field]');
  const [previous, next] = root.querySelectorAll('.projects__arrow');
  let current = 0;

  const controls = projects.map((project, index) => {
    const link = document.createElement('a');
    link.href = '#' + project.id;
    link.textContent = project.title;
    link.addEventListener('click', event => {
      event.preventDefault();
      showSlide(index);
    });
    links.append(link);

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'projects__dot';
    dot.setAttribute('aria-label', 'Show ' + project.title);
    dot.addEventListener('click', () => showSlide(index));
    dots.append(dot);
    return [link, dot];
  });

  function showSlide(index) {
    current = (index + projects.length) % projects.length;
    const project = projects[current];
    photo.src = project.image;
    photo.alt = project.alt;
    fields.forEach(field => {
      field.textContent = project[field.dataset.field];
    });
    controls.forEach((pair, i) => {
      pair.forEach(control => {
        control.classList.toggle('is-active', i === current);
        control.setAttribute('aria-current', String(i === current));
      });
    });
  }

  previous.addEventListener('click', () => showSlide(current - 1));
  next.addEventListener('click', () => showSlide(current + 1));
  const initial = projects.findIndex(project => '#' + project.id === location.hash);
  showSlide(initial < 0 ? 0 : initial);
}

initSlider(document.querySelector('.projects'), slides);
