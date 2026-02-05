document.addEventListener("DOMContentLoaded", () => {
  const grid = document.querySelector("#grid");

  imagesLoaded(grid, () => {
    new Masonry(grid, {
      itemSelector: ".grid-item",
      columnWidth: ".grid-sizer",
      percentPosition: true,
      gutter: 12,
    });
  });

  GLightbox({
    selector: ".glightbox",
    loop: true,
    touchNavigation: true,
    keyboardNavigation: true,
    closeButton: true,
    arrows: true,
  });
});
