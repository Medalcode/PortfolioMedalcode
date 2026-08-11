export const initMenu = () => {
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  if (!hamburger || hamburger.hasAttribute("data-menu-init")) return;
  hamburger.setAttribute("data-menu-init", "true");

  hamburger.addEventListener("click", () => {
    navLinks?.classList.toggle("expanded");
    hamburger.classList.toggle("active");
  });
};

document.addEventListener("astro:page-load", initMenu);
