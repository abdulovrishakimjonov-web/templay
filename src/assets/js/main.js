function initializeTooltips() {
  document
    .querySelectorAll(
      "p:not(.no-tooltip), span:not(.no-tooltip), div:not(.no-tooltip), h1:not(.no-tooltip), h2:not(.no-tooltip), h3:not(.no-tooltip), h4:not(.no-tooltip), h5:not(.no-tooltip), h6:not(.no-tooltip)"
    )
    .forEach((el) => {
      if (el.classList.contains("no-tooltip")) return;
      const style = window.getComputedStyle(el);
      const lineClamp =
        parseInt(style.getPropertyValue("-webkit-line-clamp")) || 0;
      const isClamped = lineClamp > 0 && el.scrollHeight > el.offsetHeight;
      if (isClamped && !el.hasAttribute("data-bs-toggle")) {
        el.setAttribute("data-bs-toggle", "tooltip");
        el.setAttribute("data-bs-placement", "bottom");
        el.setAttribute("data-bs-custom-class", "custom-tooltip");
        el.setAttribute("data-bs-title", el.innerText.trim());
        new bootstrap.Tooltip(el);
      }
    });
}

function faqSwitch() {
  const items = document.querySelectorAll(".faq-item");

  items.forEach((item) => {
    item.addEventListener("click", function () {
      items.forEach((i) => {
        if (i !== this) {
          i.classList.remove("active");
          const ans = i.querySelector(".answer");
          if (ans) ans.style.maxHeight = "0";
        }
      });

      this.classList.toggle("active");
      const answer = this.querySelector(".answer");

      if (this.classList.contains("active")) {
        answer.style.maxHeight = answer.scrollHeight + 25 + "px";
      } else {
        answer.style.maxHeight = "0";
      }
    });
  });

  if (items.length) {
    items[0].classList.add("active");
    const answer = items[0].querySelector(".answer");
    if (answer) answer.style.maxHeight = answer.scrollHeight + 25 + "px";
  }
}
document.addEventListener("DOMContentLoaded", function () {
  initializeTooltips();
  faqSwitch();
});

autoplay: false;
autoplayTimeout: 5000;
autoplayHoverPause: false;

var owl = $(".owl-carousel");
owl.owlCarousel({
  items: 6,
  loop: true,
  margin: 16,
  autoplay: true,
  autoplayTimeout: 3000,
  autoplayHoverPause: true,
  responsive: {
    1600: {
      item: 6,
    },
    1920: {
      items: 8,
    },
  },
});
$(".play").on("click", function () {
  owl.trigger("play.owl.autoplay", [1000]);
});
$(".stop").on("click", function () {
  owl.trigger("stop.owl.autoplay");
});
