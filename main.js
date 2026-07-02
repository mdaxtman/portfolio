// The one behavior on this page: the hero form hands a pasted job
// description to coldread. coldread reads the `jd` query param; until
// it does, the param is harmless and the link still lands.
const COLDREAD_URL = 'https://coldread.example.com';

document.getElementById('coldread-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const jd = e.target.elements.jd.value.trim();
  const url = new URL(COLDREAD_URL);
  if (jd) url.searchParams.set('jd', jd);
  window.open(url, '_blank', 'noopener');
});
