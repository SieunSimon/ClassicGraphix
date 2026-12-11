(function () {
  const cats = { all: "All work", race: "Race teams", event: "Events", crew: "Crew uniforms", emb: "Embroidery", biz: "Businesses" };
  const $ = (s, r = document) => r.querySelector(s);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");

  /* index menu (mobile) */
  const ib = $(".index-btn"), idx = $("#index");
  ib.addEventListener("click", () => {
    const open = ib.getAttribute("aria-expanded") !== "true";
    ib.setAttribute("aria-expanded", open); idx.classList.toggle("open", open);
  });
  idx.addEventListener("click", (e) => { if (e.target.closest("a")) { ib.setAttribute("aria-expanded", "false"); idx.classList.remove("open"); } });

  /* shop film: hold still for people who prefer reduced motion */
  const vid = $(".shop-video");
  if (vid && reduce.matches) { vid.removeAttribute("autoplay"); vid.pause(); }

  /* gallery filter */
  const grid = $("#grid"), tabs = $("#tabs"), more = $("#more");
  tabs.innerHTML = Object.entries(cats).map(([k, l], i) => `<button type="button" data-cat="${k}" aria-pressed="${i === 0}">${l}</button>`).join("");
  tabs.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    tabs.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    const c = b.dataset.cat;
    grid.querySelectorAll("li").forEach((li) => li.classList.toggle("hide", c !== "all" && li.dataset.cat !== c));
    grid.classList.toggle("filtered", c !== "all");
    more.hidden = c !== "all";
  });

  /* show two rows of work until asked for the rest */
  more.addEventListener("click", () => {
    const open = grid.classList.toggle("collapsed") === false;
    more.setAttribute("aria-expanded", open);
    more.textContent = open ? "Show fewer" : "See all " + grid.children.length + " pieces";
  });
})();
