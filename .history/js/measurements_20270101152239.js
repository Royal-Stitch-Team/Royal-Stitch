// Size guide and measurement guide popups
  ["size", "guide"].forEach((name) => {
    const modal = createModal(
      $(`#${name}-modal`),
      "open",
      "measurements-modal-open",
      `[data-close-${name}]`,
    );
    if (modal) onClick(`[data-open-${name}]`, (button) => modal.open(button));
  });

  // Size chart tabs
  onClick("[data-tab]", (selectedTab) => {
    $$("[data-tab]").forEach((tab) => {
      tab.classList.toggle("active", tab === selectedTab);
      tab.setAttribute("aria-selected", String(tab === selectedTab));
    });

    ["women", "men"].forEach((name) => {
      const chart = $(`#${name}-chart`);
      if (chart) chart.hidden = selectedTab.dataset.tab !== name;
    });
  });

  // Measurement form
  const measurementForm = $("#custom-form");

  onClick("[data-toggle-form]", (button) => {
    if (!measurementForm) return;

    measurementForm.hidden = !measurementForm.hidden;
    const open = !measurementForm.hidden;

    button.setAttribute("aria-expanded", String(open));
    button.textContent = open ? "Hide Measurement Form" : "Submit Your Measurements";
    if (open) $("input", measurementForm)?.focus();
  });

  measurementForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!measurementForm.reportValidity()) return;

    const feedback = $("#form-feedback");
    if (feedback) {
      feedback.textContent =
        "Front-end demo: the form is validated, but no information has been saved or sent.";
    }
    measurementForm.reset();
  });

  // Measurement instructions
  const instructions = {
    bust: [
      "Bust / Chest",
      "Wrap the tape around the fullest part of the chest, keeping it level across the back and under the arms.",
    ],
    waist: [
      "Waist",
      "Measure around your natural waistline, usually the narrowest part of your torso. Keep the tape comfortably snug.",
    ],
    hips: [
      "Hips",
      "Stand with your feet together and measure around the fullest part of your hips and seat. Keep the tape level.",
    ],
  };

  onClick("[data-point]", (selected) => {
    const instruction = instructions[selected.dataset.point];
    if (!instruction) return;

    $$("[data-point]").forEach((button) => {
      button.classList.toggle("active", button === selected);
      button.setAttribute("aria-pressed", String(button === selected));
    });

    $$("[data-tape]").forEach((tape) => {
      tape.classList.toggle("active", tape.dataset.tape === selected.dataset.point);
    });

    const title = $("#point-title");
    const copy = $("#point-copy");
    if (title) title.textContent = instruction[0];
    if (copy) copy.textContent = instruction[1];
  });

  /* Escape Key */
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;

    setMenu(false);
    setSearch(false);
    modals.forEach((modal) => modal.close());
  });
});