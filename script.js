const cur = document.getElementById("cur");
let mx = 0,
  my = 0;
document.addEventListener("mousemove", (e) => {
  mx = e.clientX;
  my = e.clientY;
  cur.style.left = mx + "px";
  cur.style.top = my + "px";
});
document.querySelectorAll("a,button").forEach((el) => {
  el.addEventListener("mouseenter", () => cur.classList.add("big"));
  el.addEventListener("mouseleave", () => cur.classList.remove("big"));
});

const pb = document.getElementById("pb");
window.addEventListener("scroll", () => {
  const h = document.documentElement;
  pb.style.width =
    (window.scrollY / (h.scrollHeight - h.clientHeight)) * 100 + "%";
});

const nav = document.getElementById("nav");
window.addEventListener("scroll", () =>
  nav.classList.toggle("scrolled", window.scrollY > 60),
);

const ham = document.getElementById("ham"),
  mob = document.getElementById("mob");
ham.addEventListener("click", () => {
  ham.classList.toggle("open");
  mob.classList.toggle("open");
});
document.querySelectorAll(".mob-l").forEach((l) =>
  l.addEventListener("click", () => {
    ham.classList.remove("open");
    mob.classList.remove("open");
  }),
);

const ro = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("on");
    });
  },
  { threshold: 0.07 },
);
document.querySelectorAll(".r,.rfx,.rfy").forEach((el) => ro.observe(el));

const sqs = document.querySelectorAll(".sq");
const sqObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        sqs.forEach((s, i) =>
          setTimeout(() => s.classList.add("on"), i * 140),
        );
        sqObs.disconnect();
      }
    });
  },
  { threshold: 0.2 },
);
if (sqs[0]) sqObs.observe(sqs[0].closest(".steps5"));

function animCounter(el) {
  const t = parseFloat(el.dataset.t),
    s = el.dataset.s || "",
    p = el.dataset.p || "";
  const dec = t % 1 !== 0;
  let c = 0,
    step = t / 110;
  const ti = setInterval(() => {
    c += step;
    if (c >= t) {
      c = t;
      clearInterval(ti);
    }
    el.textContent = p + (dec ? c.toFixed(1) : Math.floor(c)) + s;
  }, 16);
}
const cObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.querySelectorAll(".counter").forEach((n) => animCounter(n));
        cObs.unobserve(e.target);
      }
    });
  },
  { threshold: 0.3 },
);
document.querySelectorAll(".big-stats").forEach((el) => cObs.observe(el));

const ffs = document.querySelectorAll(".frow-fill");
const fObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        ffs.forEach((f) =>
          setTimeout(() => {
            f.style.width = f.dataset.w + "%";
          }, 200),
        );
        fObs.disconnect();
      }
    });
  },
  { threshold: 0.3 },
);
if (ffs[0]) fObs.observe(ffs[0].closest(".strat-grid"));

const tls = document.querySelectorAll(".tl-fill");
const tlObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        tls.forEach((f, i) =>
          setTimeout(
            () => {
              f.style.width = f.dataset.w + "%";
            },
            i * 300 + 200,
          ),
        );
        tlObs.disconnect();
      }
    });
  },
  { threshold: 0.3 },
);
if (tls[0]) tlObs.observe(tls[0].closest(".tl-card"));

const exps = document.querySelectorAll(".exp-item");
const expObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        exps.forEach((el, i) =>
          setTimeout(() => el.classList.add("on"), i * 120),
        );
        expObs.disconnect();
      }
    });
  },
  { threshold: 0.1 },
);
if (exps[0]) expObs.observe(exps[0].closest(".exp-list"));
