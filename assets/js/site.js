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

  // ----- Keep the sidebar pinned only while all of it fits in the window -----
  var sidebar = document.querySelector(".sidebar");
  if (sidebar) {
    var fitSidebar = function () {
      var height = sidebar.offsetHeight;
      var rem = parseFloat(window.getComputedStyle(document.documentElement).fontSize) || 16;
      // The styles use the height to pin the sidebar higher in a shorter window,
      // up to 1rem from the top with 1rem to spare below it.
      sidebar.style.setProperty("--sidebar-height", height + "px");
      sidebar.classList.toggle("is-unpinned", height + 2 * rem > window.innerHeight);
    };
    window.addEventListener("resize", fitSidebar);
    window.addEventListener("load", fitSidebar);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(fitSidebar);
    }
    fitSidebar();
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
  var scroller = document.createElement("div");
  scroller.className = "lightbox-scroll";
  scroller.appendChild(image);
  var hint = document.createElement("p");
  hint.className = "lightbox-hint";
  hint.textContent = "Scroll sideways to see the whole figure";
  hint.hidden = true;
  var caption = document.createElement("figcaption");

  figure.appendChild(closeButton);
  figure.appendChild(scroller);
  figure.appendChild(hint);
  figure.appendChild(caption);
  dialog.appendChild(figure);
  document.body.appendChild(dialog);

  // A very wide figure would shrink to a sliver on a narrow screen. It is
  // flagged here so the styles can show it taller there, scrolling sideways.
  function fitFigure() {
    if (!image.complete || !image.naturalHeight) {
      return;
    }
    dialog.classList.toggle("is-wide", image.naturalWidth / image.naturalHeight > 3);
    var overflows = scroller.scrollWidth > scroller.clientWidth + 1;
    hint.hidden = !overflows;
    // Reachable with the keyboard only while there is something to scroll.
    if (overflows) {
      scroller.tabIndex = 0;
    } else {
      scroller.removeAttribute("tabindex");
    }
  }
  image.addEventListener("load", fitFigure);
  window.addEventListener("resize", fitFigure);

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
      var href = link.getAttribute("href");
      if (image.getAttribute("src") !== href) {
        dialog.classList.remove("is-wide");
        hint.hidden = true;
        image.src = href;
      }
      caption.textContent = link.getAttribute("data-caption") || "";
      caption.hidden = !caption.textContent;
      dialog.showModal();
      fitFigure();
      scroller.scrollLeft = 0;
    });
  });
})();
