document.addEventListener("DOMContentLoaded", () => {

  /* =====================================
     PRELOADER
  ===================================== */

  const preloader = document.getElementById("preloader");
  const lines = document.querySelectorAll(".preloader-line");

  if (preloader && lines.length) {

    lines.forEach((line, index) => {

      setTimeout(() => {

        line.style.transition = "all .8s ease";
        line.style.opacity = "1";
        line.style.transform = "translateY(0px)";

      }, index * 1000);

      setTimeout(() => {

        line.style.opacity = "0";

      }, index * 1000 + 700);

    });

    setTimeout(() => {

      preloader.style.transition =
        "transform 1s cubic-bezier(.16,1,.3,1)";

      preloader.style.transform =
        "translateY(-100%)";

      setTimeout(() => {
        preloader.remove();
      }, 1000);

    }, 3500);

  }

  /* =====================================
     SCROLL REVEAL
  ===================================== */

  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach(el => {

    el.style.opacity = "0";
    el.style.transform = "translateY(40px)";
    el.style.transition =
      "all .9s cubic-bezier(.16,1,.3,1)";

  });

  const revealObserver =
    new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.style.opacity = "1";
          entry.target.style.transform =
            "translateY(0px)";

          revealObserver.unobserve(entry.target);

        }

      });

    }, {
      threshold: 0.15
    });

  reveals.forEach(el => revealObserver.observe(el));

  /* =====================================
     COUNTER ANIMATION
  ===================================== */

  const counters =
    document.querySelectorAll(".counter");

  const counterObserver =
    new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;

        const target =
          parseInt(counter.dataset.target);

        let value = 0;

        const increment =
          target / 80;

        const update = () => {

          value += increment;

          if (value < target) {

            counter.textContent =
              Math.floor(value);

            requestAnimationFrame(update);

          } else {

            counter.textContent =
              target + (target === 10 ? "X" : "%");

          }

        };

        update();

        counterObserver.unobserve(counter);

      });

    });

  counters.forEach(counter =>
    counterObserver.observe(counter)
  );

  /* =====================================
     CHART BARS
  ===================================== */

  const bars =
    document.querySelectorAll(".chart-bar");

  bars.forEach(bar => {

    const width =
      bar.style.width || getComputedStyle(bar).width;

    bar.dataset.width = width;

    bar.style.width = "0%";

  });

  const barObserver =
    new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          const bar = entry.target;

          bar.style.transition =
            "width 1.5s cubic-bezier(.16,1,.3,1)";

          bar.style.width =
            bar.dataset.width;

          barObserver.unobserve(bar);

        }

      });

    }, {
      threshold: 0.2
    });

  bars.forEach(bar =>
    barObserver.observe(bar)
  );

  /* =====================================
     SPOTLIGHT CURSOR
  ===================================== */

  const spotlight =
    document.getElementById("spotlight");

  if (spotlight && window.innerWidth > 1024) {

    document.addEventListener("mousemove", e => {

      spotlight.style.left =
        e.clientX + "px";

      spotlight.style.top =
        e.clientY + "px";

    });

  }

  /* =====================================
     MAGNETIC BUTTONS
  ===================================== */

  const magneticButtons =
    document.querySelectorAll(".magnetic");

  magneticButtons.forEach(button => {

    button.addEventListener("mousemove", e => {

      const rect =
        button.getBoundingClientRect();

      const x =
        e.clientX - rect.left;

      const y =
        e.clientY - rect.top;

      const moveX =
        (x - rect.width / 2) * 0.15;

      const moveY =
        (y - rect.height / 2) * 0.15;

      button.style.transform =
        `translate(${moveX}px, ${moveY}px)`;

    });

    button.addEventListener("mouseleave", () => {

      button.style.transform =
        "translate(0px,0px)";

    });

  });

  /* =====================================     INPUT FOCUS EFFECTS
  ===================================== */

  const inputs =
    document.querySelectorAll(".input-modern");

  inputs.forEach(input => {

    input.addEventListener("focus", function() {
      this.style.boxShadow = "0 0 0 3px rgba(0, 102, 255, 0.15)";
    });

    input.addEventListener("blur", function() {
      this.style.boxShadow = "none";
    });

  });

  /* =====================================     MOBILE MENU
  ===================================== */

  const mobileBtn =
    document.getElementById("mobileBtn");

  const mobileMenu =
    document.getElementById("mobileMenu");

  if (mobileBtn && mobileMenu) {

    mobileBtn.addEventListener("click", () => {

      mobileMenu.classList.toggle("hidden");

    });

    mobileMenu
      .querySelectorAll("a")
      .forEach(link => {

        link.addEventListener("click", () => {

          mobileMenu.classList.add("hidden");

        });

      });

  }

  /* =====================================
     FORM SUCCESS STATE
  ===================================== */

  const form =
    document.getElementById("shadow-pilot-form");

  if (form) {

    form.addEventListener("submit", e => {

      e.preventDefault();

      form.innerHTML = `

        <div class="text-center py-10">

          <div
          class="text-5xl mb-4 inline-flex items-center justify-center w-16 h-16 rounded-full"
          style="background: linear-gradient(135deg, #0066FF 0%, #00D4FF 100%); animation: pulse 2s ease-in-out infinite;">

            <span style="color: white; font-weight: bold;">✓</span>

          </div>

          <h3
          class="font-display text-4xl uppercase mb-4 mt-6">

            Application Received

          </h3>

          <p
          class="text-black/60 text-lg">

            We'll reach out within
            24 hours to discuss your pilot.

          </p>

          <div class="mt-8 pt-8 border-t border-black/10">
            <p class="text-sm text-black/40">Thank you for choosing Plinth</p>
          </div>

        </div>

      `;

    });

  }

  /* =====================================
     ACTIVE NAV LINK
  ===================================== */

  const sections =
    document.querySelectorAll("section[id]");

  const navLinks =
    document.querySelectorAll("header a[href^='#']");

  window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

      const top =
        section.offsetTop - 200;

      if (scrollY >= top) {

        current = section.id;

      }

    });

    navLinks.forEach(link => {

      link.classList.remove("opacity-50");

      if (
        link.getAttribute("href") ===
        "#" + current
      ) {

        link.classList.add("opacity-50");

      }

    });

  });

});