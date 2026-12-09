// DEVELOPER: Remy Hunt, IS117-003, Fall 2026
// Bootstrap contact form demo: validates fields and displays a local confirmation.
(() => {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }

    const notice = document.getElementById("formNotice");
    notice.classList.remove("d-none");
    form.reset();
    form.classList.remove("was-validated");
  });
})();
