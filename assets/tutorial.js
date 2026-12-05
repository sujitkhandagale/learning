/* Optional enhancements. Reading and navigation work without JavaScript. */
(() => {
  "use strict";
  document.documentElement.classList.add("js-enabled");
  const announce = (message) => {
    const target = document.querySelector("#announcement");
    if (target) target.textContent = message;
  };

  document.querySelectorAll(".copy-button").forEach((button) => {
    button.addEventListener("click", async () => {
      const code = button.closest(".code-block").querySelector("code");
      try {
        if (!navigator.clipboard) throw new Error("Clipboard unavailable");
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = "Copied";
        announce("Code copied to clipboard.");
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        button.textContent = "Selected";
        announce("Code selected. Use your keyboard or browser menu to copy.");
      }
      window.setTimeout(() => { button.textContent = "Copy"; }, 1800);
    });
  });

  const search = document.querySelector("#course-search");
  const category = document.querySelector("#category-filter");
  if (search && category) {
    const cards = [...document.querySelectorAll(".course-card")];
    const filter = () => {
      const query = search.value.trim().toLocaleLowerCase();
      let count = 0;
      cards.forEach((card) => {
        card.hidden = !(card.dataset.search.includes(query)
          && (category.value === "all" || card.dataset.category === category.value));
        if (!card.hidden) count += 1;
      });
      document.querySelector("#catalog-count").textContent = `${count} ${count === 1 ? "tutorial" : "tutorials"}`;
      document.querySelector(".catalog-empty").hidden = count > 0;
    };
    search.addEventListener("input", filter);
    category.addEventListener("change", filter);
  }

  const course = document.body.dataset.course;
  if (!course) return;
  const controls = [...document.querySelectorAll("[data-complete]")];
  const storageKey = `learning-fieldnotes:${course}:v1`;
  let completed = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (Array.isArray(saved)) {
      completed = new Set(saved.filter((n) => Number.isInteger(n) && n >= 1 && n <= controls.length));
    }
  } catch { /* File URLs and restricted browsers may not permit storage. */ }
  const updateProgress = () => {
    controls.forEach((control) => { control.checked = completed.has(Number(control.dataset.complete)); });
    document.querySelectorAll("[data-toc]").forEach((link) => {
      link.querySelector(".toc-done").hidden = !completed.has(Number(link.dataset.toc));
    });
    const progress = document.querySelector("#course-progress");
    progress.value = completed.size;
    progress.textContent = `${completed.size} of ${controls.length}`;
    document.querySelector("[data-progress-label]").textContent = `${completed.size}/${controls.length}`;
  };
  controls.forEach((control) => {
    control.addEventListener("change", () => {
      const number = Number(control.dataset.complete);
      if (control.checked) completed.add(number);
      else completed.delete(number);
      updateProgress();
      try {
        localStorage.setItem(storageKey, JSON.stringify([...completed]));
      } catch {
        document.querySelector(".progress-note").textContent = "Progress is available for this visit; browser storage is unavailable.";
      }
      announce(`${completed.size} of ${controls.length} lessons complete.`);
    });
  });
  updateProgress();

  const toc = document.querySelector(".toc");
  if (window.matchMedia("(max-width: 800px)").matches) toc.open = false;
  const lessonSearch = document.querySelector("#lesson-search");
  lessonSearch.addEventListener("input", () => {
    const query = lessonSearch.value.trim().toLocaleLowerCase();
    let count = 0;
    document.querySelectorAll("[data-toc]").forEach((link) => {
      const match = `${link.dataset.level} ${link.textContent}`.toLocaleLowerCase().includes(query);
      link.parentElement.hidden = !match;
      if (match) count += 1;
    });
    document.querySelectorAll('.toc [data-index-stage]').forEach((heading) => {
      const links = [...document.querySelectorAll('.toc [data-toc]')].filter((link) => link.dataset.level === heading.dataset.indexStage);
      heading.hidden = !links.some((link) => !link.parentElement.hidden);
    });
    document.querySelector(".toc-empty").hidden = count > 0;
    announce(`${count} lessons match in the index. Lesson content remains available below.`);
  });

  if ("IntersectionObserver" in window) {
    const visible = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.add(Number(entry.target.dataset.lesson));
        else visible.delete(Number(entry.target.dataset.lesson));
      });
      const active = [...visible].sort((a, b) => a - b)[0];
      if (!active) return;
      document.querySelectorAll("[data-toc]").forEach((link) => {
        if (Number(link.dataset.toc) === active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }, { rootMargin: "-15% 0px -65% 0px", threshold: 0 });
    document.querySelectorAll("[data-lesson]").forEach((section) => observer.observe(section));
  }
})();
