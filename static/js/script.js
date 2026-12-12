document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});

const randomColor = () => {
  let hue = Math.floor(Math.random() * 360);
  if (hue > 75 && hue < 165 && Math.random() < 0.75) hue = (hue + 140) % 360;
  const sat = 40 + Math.floor(Math.random() * 35);
  const light = 80 + Math.floor(Math.random() * 10);
  return "hsl(" + hue + " " + sat + "% " + light + "%)";
};

document.querySelectorAll(".gallery-colors").forEach((gallery) => {
  const items = Array.from(gallery.children);
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const swap = items[i];
    items[i] = items[j];
    items[j] = swap;
  }
  const place = (item, height) => {
    const swatch = item.querySelector(".swatch");
    if (!swatch) return;
    swatch.style.height = height + "px";
    const caption = item.querySelector(".caption");
    const extra = caption ? Math.ceil(caption.getBoundingClientRect().height) : 0;
    item.style.gridRowEnd = "span " + (height + extra + 24);
  };
  const projects = gallery.classList.contains("gallery-projects");
  items.forEach((item, index) => {
    gallery.appendChild(item);
    const swatch = item.querySelector(".swatch");
    if (swatch) swatch.style.background = randomColor();
    if (projects || index >= 2) place(item, 140 + Math.floor(Math.random() * 260));
  });
  if (!projects && items[0]) {
    const wide = Math.random() < 0.5 ? 3 : 2;
    const slots = Math.min(wide === 3 ? 2 : 3, items.length);
    const wideAt = Math.floor(Math.random() * slots);
    const tall = 240 + Math.floor(Math.random() * 180);
    items.forEach((item, index) => {
      item.style.gridColumn = index === wideAt ? "span " + wide : "auto";
      if (index !== wideAt && index >= slots) return;
      let height = tall;
      if (index !== wideAt) {
        height = 180 + Math.floor(Math.random() * 160);
        if (Math.abs(height - tall) < 80) height = tall + (tall > 320 ? -120 : 120);
      }
      place(item, height);
    });
  }
});

document.querySelectorAll("[data-project-swatch]").forEach((el) => {
  const thumbs = el.parentElement.querySelector("[data-project-thumbs]");
  const widths = [112, 124, 140, 168, 196];
  if (!thumbs) {
    el.style.background = randomColor();
    return;
  }
  const count = 6 + Math.floor(Math.random() * 4);
  for (let i = 0; i < count; i += 1) {
    const button = document.createElement("button");
    button.type = "button";
    const color = randomColor();
    button.style.background = color;
    button.style.width = widths[Math.floor(Math.random() * widths.length)] + "px";
    button.dataset.color = color;
    button.setAttribute("aria-label", "Swatch");
    thumbs.appendChild(button);
  }
  const buttons = [...thumbs.querySelectorAll("button")];
  const apply = (button) => {
    el.style.background = button.dataset.color;
    buttons.forEach((item) => item.classList.toggle("is-active", item === button));
  };
  buttons.forEach((button) => button.addEventListener("click", () => apply(button)));
  if (buttons[0]) apply(buttons[0]);
});

document.querySelectorAll(".post-figure").forEach((figure) => {
  figure.style.background = randomColor();
  figure.style.width = (64 + Math.floor(Math.random() * 37)) + "%";
  figure.style.height = (320 + Math.floor(Math.random() * 360)) + "px";
  figure.style.clipPath = "none";
  figure.style.borderRadius = "16px";
});

(() => {
  const nav = document.querySelector('nav.pills[aria-label="Project categories"]');
  const gallery = document.querySelector('.gallery-projects[data-live-filter="true"]');
  if (!nav || !gallery) return;
  const cards = [...gallery.children];
  const apply = (name) => {
    const key = (name || "all").toLowerCase();
    cards.forEach((card) => {
      const cats = (card.dataset.categories || "").toLowerCase().split(",");
      card.hidden = key !== "all" && !cats.includes(key);
    });
    nav.querySelectorAll("a").forEach((link) => {
      if (link.dataset.filter === key) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  };
  nav.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-filter]");
    if (!link) return;
    event.preventDefault();
    apply(link.dataset.filter);
    history.pushState({ filter: link.dataset.filter }, "", link.href);
  });
  window.addEventListener("popstate", () => {
    const link = [...nav.querySelectorAll("a[data-filter]")].find((item) => item.href === location.href);
    if (link) apply(link.dataset.filter);
  });
  const current = nav.querySelector("[aria-current='page']");
  if (current) apply(current.dataset.filter);
})();

document.querySelectorAll(".newsletter").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.querySelector(".newsletter-row").hidden = true;
    form.querySelector(".newsletter-thanks").hidden = false;
  });
});

const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('is-open', !open);
  });
}

document.querySelectorAll('[data-slideshow]').forEach((root) => {
  const slides = Array.from(root.querySelectorAll('.slide'));
  const dots = Array.from(root.querySelectorAll('.slide-dot'));
  if (!slides.length) return;
  let index = 0;
  let timer;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const show = (next) => {
    slides[index].classList.remove('is-active');
    slides[index].setAttribute('aria-hidden', 'true');
    if (dots[index]) dots[index].classList.remove('is-active');
    index = (next + slides.length) % slides.length;
    slides[index].classList.add('is-active');
    slides[index].removeAttribute('aria-hidden');
    if (dots[index]) dots[index].classList.add('is-active');
  };
  const start = () => {
    if (reduced) return;
    clearInterval(timer);
    timer = setInterval(() => show(index + 1), 5000);
  };
  root.querySelector('.prev').addEventListener('click', () => { show(index - 1); start(); });
  root.querySelector('.next').addEventListener('click', () => { show(index + 1); start(); });
  dots.forEach((dot, i) => dot.addEventListener('click', () => { show(i); start(); }));
  start();
});

document.querySelectorAll('[data-about-gallery]').forEach((root) => {
  const photo = root.querySelector('.about-photo');
  const thumbs = root.querySelector('.about-thumbs');
  const buttons = Array.from(root.querySelectorAll('.about-thumbs button'));
  for (let i = buttons.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const swap = buttons[i];
    buttons[i] = buttons[j];
    buttons[j] = swap;
  }
  const min = Number(root.getAttribute('data-min') || 3);
  const max = Number(root.getAttribute('data-max') || 5);
  const count = min + Math.floor(Math.random() * (max - min + 1));
  buttons.forEach((button, index) => {
    thumbs.appendChild(button);
    const show = index < count;
    button.hidden = !show;
    if (!show) {
      button.classList.remove('is-active');
      return;
    }
    const color = randomColor();
    button.style.background = color;
    button.dataset.color = color;
    button.classList.toggle('is-active', index === 0);
  });
  const active = buttons.find((button) => !button.hidden);
  if (active && photo) {
    photo.style.background = active.dataset.color;
    photo.style.aspectRatio = active.offsetWidth + ' / ' + active.offsetHeight;
    photo.setAttribute('aria-label', active.dataset.name || '');
  }
  root.querySelectorAll('.about-thumbs button').forEach((button) => {
    button.addEventListener('click', () => {
      photo.style.background = button.dataset.color;
      photo.style.aspectRatio = button.offsetWidth + ' / ' + button.offsetHeight;
      photo.setAttribute('aria-label', button.dataset.name || '');
      root.querySelectorAll('.about-thumbs button').forEach((item) => {
        item.classList.toggle('is-active', item === button);
      });
    });
  });
});

document.querySelectorAll('[data-toggle]').forEach((button) => {
  button.addEventListener('click', () => {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    if (!panel) return;
    const open = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!open));
    panel.hidden = open;
    button.textContent = open ? 'Show the rest' : 'Hide the rest';
  });
});

document.querySelectorAll('.archive-more').forEach((button) => {
  const links = [...button.parentElement.querySelectorAll('a')].slice(3);
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') === 'true';
    links.forEach((link) => { link.hidden = open; });
    button.setAttribute('aria-expanded', String(!open));
  });
});
