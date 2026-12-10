// Fill these in. Anything left empty stays hidden on the page.
const CONTACT = {
  github: "https://github.com/something122204",
  linkedin: "",
  email: ""
};

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const press = (buttons, active) => buttons.forEach(b => b.setAttribute("aria-pressed", b === active));

/* Menu */
const menuBtn = $(".menu-btn"), menu = $("#menu");
const setMenu = open => { menu.classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", open); };
menuBtn.onclick = () => setMenu(!menu.classList.contains("open"));
menu.onclick = e => { if (e.target.tagName === "A") setMenu(false); };

/* Highlight the section being read */
const spy = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  $$("#menu a").forEach(a => a.classList.toggle("active", a.hash === "#" + en.target.id));
}), { rootMargin: "-40% 0px -55% 0px" });
$$("main section").forEach(s => spy.observe(s));

/* Skills */
const chips = $$(".chip");
chips.forEach(c => c.onclick = () => { press(chips, c); $("#skill-note").textContent = c.dataset.note; });

/* Contact */
$("#github").href = CONTACT.github;
if (CONTACT.linkedin) { $("#linkedin").href = CONTACT.linkedin; $("#linkedin").hidden = false; }
if (CONTACT.email) {
  const copy = $("#copy"), form = $("#form");
  copy.hidden = form.hidden = false;
  copy.onclick = async () => {
    try { await navigator.clipboard.writeText(CONTACT.email); copy.textContent = "Email copied"; }
    catch { copy.textContent = CONTACT.email; }
  };
  form.onsubmit = e => {
    e.preventDefault();
    const d = new FormData(form);
    location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Hello from " + d.get("name"))}&body=${encodeURIComponent(d.get("message"))}`;
  };
}
$("#year").textContent = new Date().getFullYear();

/* Profile picture */
const profileCard = $(".profile-card");
const profileDialog = $("#profile-dialog");
const profileClose = $(".profile-dialog-close");

profileCard.onclick = () => profileDialog.showModal();
profileClose.onclick = () => profileDialog.close();
profileDialog.onclick = event => {
  if (event.target === profileDialog) profileDialog.close();
};
