// Hero changes with the visitor's time of day
const hour = new Date().getHours();
const night = hour >= 18 || hour < 5;
document.querySelector('header').classList.toggle('night', night);
document.getElementById('greeting').textContent =
  night ? 'Sleep under bush stars' : hour < 12 ? 'Wake up in the bush' : 'Slow afternoons in the bush';

// Wildlife picker
const animals = {
  Giraffe: 'The tallest animal on land. Look up above the thorn trees.',
  Zebra: 'No two zebras have the same stripe pattern.',
  Impala: 'Can leap about 3 metres high when startled.',
  Nyala: 'Shy antelope. Males are dark with yellow legs.',
  Buffalo: 'One of the Big Five. Admire from a distance.'
};
const box = document.getElementById('animals');
Object.keys(animals).forEach(name => {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = name;
  b.onclick = () => {
    box.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    document.getElementById('fact').textContent = animals[name];
  };
  box.append(b);
});
box.firstChild.click();

// Booking enquiry: checks dates, then opens an email
const $ = id => document.getElementById(id);
const today = new Date().toLocaleDateString('en-CA');
$('in').min = $('out').min = today;
$('in').onchange = () => $('out').min = $('in').value;

$('form').onsubmit = e => {
  e.preventDefault();
  const nights = (new Date($('out').value) - new Date($('in').value)) / 864e5;
  if (nights < 1) return $('msg').textContent = 'Pick a check-out date after your check-in date.';
  const body = `Hi, I'm ${$('name').value}. I'd like to stay ${nights} night(s), ${$('in').value} to ${$('out').value}, ${$('guests').value} guest(s).`;
  $('msg').textContent = 'Opening your email app. Press send there.';
  location.href = `mailto:Stay@matsila.co.za?subject=Booking enquiry&body=${encodeURIComponent(body)}`;
};
