/* Small enhancements for the homepage. The page works without this script:
   the section list simply stays hidden and figures open as plain image links. */
(function () {
  "use strict";

  // ----- Section list in the sidebar, built from the page's headings -----
  var toc = document.querySelector("[data-toc]");
  var headings = Array.prototype.slice.call(document.querySelectorAll("main h2[id]"));

  if (toc && headings.length > 1) {
    var links = headings.map(function (heading) {
      var link = document.createElement("a");
      link.href = "#" + heading.id;
      link.textContent = heading.textContent;
      toc.appendChild(link);
      return link;
    });
    toc.hidden = false;

    var ticking = false;
    var markCurrent = function () {
      ticking = false;
      var current = 0;
      var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (window.scrollY < 8) {
        current = 0;
      } else if (atBottom) {
        current = headings.length - 1;
      } else {
        headings.forEach(function (heading, index) {
          if (heading.getBoundingClientRect().top <= 140) {
            current = index;
          }
        });
      }
      links.forEach(function (link, index) {
        link.classList.toggle("is-active", index === current);
      });
    };
    window.addEventListener("scroll", function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(markCurrent);
      }
    }, { passive: true });
    window.addEventListener("resize", markCurrent);
    markCurrent();
  }

  // ----- Click a publication figure to view it full size -----
  var zoomLinks = document.querySelectorAll("a[data-zoom]");
  if (!zoomLinks.length || typeof HTMLDialogElement === "undefined") {
    return;
  }

  var dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  dialog.setAttribute("aria-label", "Figure");

  var figure = document.createElement("figure");
  var closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.className = "lightbox-close";
  closeButton.setAttribute("aria-label", "Close");
  closeButton.textContent = "×";
  var image = document.createElement("img");
  image.alt = "";
  var caption = document.createElement("figcaption");

  figure.appendChild(closeButton);
  figure.appendChild(image);
  figure.appendChild(caption);
  dialog.appendChild(figure);
  document.body.appendChild(dialog);

  closeButton.addEventListener("click", function () {
    dialog.close();
  });
  dialog.addEventListener("click", function (event) {
    // A click on the dimmed area outside the figure closes the viewer.
    if (event.target === dialog) {
      dialog.close();
    }
  });

  Array.prototype.forEach.call(zoomLinks, function (link) {
    link.addEventListener("click", function (event) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) {
        return;
      }
      event.preventDefault();
      image.src = link.getAttribute("href");
      caption.textContent = link.getAttribute("data-caption") || "";
      caption.hidden = !caption.textContent;
      dialog.showModal();
    });
  });
})();
