async function loadHeader() {
  const res = await fetch('../htmlPages/header.html');
  const headerHTML = await res.text();
  document.getElementById('header-placeholder').innerHTML = headerHTML;
}
loadHeader();