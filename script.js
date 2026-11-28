const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const currentYear = document.querySelector("#current-year");

currentYear.textContent = new Date().getFullYear();

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  }
});

document.querySelectorAll("[data-slider]").forEach((slider) => {
  const track = slider.querySelector(".slider-track");
  const prev = slider.querySelector(".slider-prev");
  const next = slider.querySelector(".slider-next");
  const dots = slider.querySelectorAll(".slider-dots span");
  if (!track || !prev || !next) return;

  const slideCount = track.children.length;
  const currentIndex = () => Math.round(track.scrollLeft / track.clientWidth);

  const update = () => {
    const index = currentIndex();
    prev.disabled = index <= 0;
    next.disabled = index >= slideCount - 1;
    dots.forEach((dot, i) => dot.classList.toggle("is-active", i === index));
  };

  const goTo = (index) => {
    track.scrollTo({ left: index * track.clientWidth });
  };

  prev.addEventListener("click", () => goTo(currentIndex() - 1));
  next.addEventListener("click", () => goTo(currentIndex() + 1));
  track.addEventListener("scroll", update, { passive: true });
  track.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") goTo(currentIndex() - 1);
    if (event.key === "ArrowRight") goTo(currentIndex() + 1);
  });
  update();
});
