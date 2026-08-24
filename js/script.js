/* =========================================================================
   PULSE DIGITAL — MAIN JAVASCRIPT
   =========================================================================
   This file is split into clearly labeled sections:
     1. Mobile navigation toggle
     2. Scroll-reveal animation for .reveal elements
     3. Contact form handling (front-end only for now)
        -> Read the big comment block in Section 3 when you're ready to
           connect the form to a real backend / email service.
   ========================================================================= */

document.addEventListener("DOMContentLoaded", function () {

  /* ===========================================================
     1. MOBILE NAVIGATION TOGGLE
     Opens/closes the nav-links list on small screens when the
     hamburger button (#navToggle) is clicked.
  =========================================================== */
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // Close the mobile menu automatically when a link is tapped
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }


  /* ===========================================================
     2. SCROLL-REVEAL ANIMATION
     Any element with class="reveal" will fade + slide up the
     first time it scrolls into view. Add the "reveal" class to
     any element in the HTML to give it this effect.
  =========================================================== */
  const revealEls = document.querySelectorAll(".reveal");

  if (revealEls.length && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target); // only animate once
          }
        });
      },
      { threshold: 0.15 }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback: if IntersectionObserver isn't supported, just show everything
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }


  /* ===========================================================
     3b. CAROUSEL
     Powers the testimonial carousel on index.html (#testimonialCarousel).
     Works generically: it counts however many .carousel-slide elements
     exist, builds that many dots automatically, and slides the track by
     translateX(). Reused anywhere by copying the same three IDs.
  =========================================================== */
  const carouselTrack = document.getElementById("testimonialTrack");
  const carouselDotsWrap = document.getElementById("carouselDots");
  const carouselPrevBtn = document.getElementById("carouselPrev");
  const carouselNextBtn = document.getElementById("carouselNext");
  const carouselEl = document.getElementById("testimonialCarousel");

  if (carouselTrack && carouselDotsWrap && carouselPrevBtn && carouselNextBtn) {
    const slides = carouselTrack.querySelectorAll(".carousel-slide");
    let currentSlide = 0;
    let autoplayTimer = null;

    // Build one dot button per slide
    slides.forEach(function (_, index) {
      const dot = document.createElement("button");
      dot.className = "carousel-dot";
      dot.setAttribute("aria-label", "Go to testimonial " + (index + 1));
      dot.addEventListener("click", function () {
        goToSlide(index);
      });
      carouselDotsWrap.appendChild(dot);
    });

    const dots = carouselDotsWrap.querySelectorAll(".carousel-dot");

    function goToSlide(index) {
      // Wrap around so prev/next loop infinitely
      currentSlide = (index + slides.length) % slides.length;
      carouselTrack.style.transform = "translateX(-" + currentSlide * 100 + "%)";
      dots.forEach(function (dot, i) {
        dot.classList.toggle("active", i === currentSlide);
      });
    }

    function startAutoplay() {
      autoplayTimer = setInterval(function () {
        goToSlide(currentSlide + 1);
      }, 6000); // change 6000 to any millisecond value to adjust speed
    }

    function stopAutoplay() {
      clearInterval(autoplayTimer);
    }

    carouselPrevBtn.addEventListener("click", function () {
      goToSlide(currentSlide - 1);
      stopAutoplay();
      startAutoplay(); // reset the timer so it doesn't jump right after a manual click
    });

    carouselNextBtn.addEventListener("click", function () {
      goToSlide(currentSlide + 1);
      stopAutoplay();
      startAutoplay();
    });

    // Pause autoplay while the user is hovering/reading a testimonial
    if (carouselEl) {
      carouselEl.addEventListener("mouseenter", stopAutoplay);
      carouselEl.addEventListener("mouseleave", startAutoplay);
    }

    goToSlide(0);
    startAutoplay();
  }


  /* ===========================================================
     3. CONTACT FORM HANDLING
     Right now this ONLY runs in the browser: it validates the
     required fields and shows a success message. It does NOT
     send an email or save data anywhere yet — that needs a
     backend, which is the "next step" you mentioned.
  =========================================================== */
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const submitBtn = document.getElementById("submitBtn");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault(); // stop the browser's default page-reload submit

      // ---- Basic validation ----
      // Collect all fields marked "required" plus the services checkboxes.
      const requiredFields = contactForm.querySelectorAll("[required]");
      let isValid = true;

      requiredFields.forEach(function (field) {
        if (!field.value.trim()) {
          isValid = false;
          field.style.borderColor = "#EF4444"; // highlight empty required field in red
        } else {
          field.style.borderColor = ""; // reset to default styling
        }
      });

      // Require at least one service checkbox to be selected
      const checkedServices = contactForm.querySelectorAll('input[name="services"]:checked');
      if (checkedServices.length === 0) {
        isValid = false;
      }

      if (!isValid) {
        formStatus.className = "form-status error";
        formStatus.textContent = "Please fill in all required fields and select at least one service.";
        return;
      }

      // ---- Gather form data into a simple object ----
      // This "data" object is exactly what you would send to a backend,
      // an email service, or a spreadsheet/database later.
      const formData = new FormData(contactForm);
      const data = {
        fullName: formData.get("fullName"),
        businessName: formData.get("businessName"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        website: formData.get("website"),
        industry: formData.get("industry"),
        services: formData.getAll("services"), // array, since multiple can be checked
        budget: formData.get("budget"),
        timeline: formData.get("timeline"),
        message: formData.get("message"),
      };

      // For now, just log it so you can see the captured data while testing
      console.log("Contact form submitted:", data);
fetch("https://script.google.com/macros/s/AKfycbzKMbXQo74U2RGaZ-5VqhUjk2ycVg3XaKHh7rhQOYNs4ljzXD0X3Za6qJo9e_2sK740/exec", {
  method: "POST",
  body: JSON.stringify(data)
});
      /* =========================================================
         >>> CONNECTING THIS FORM TO A BACKEND (read this when ready) <<<

         Right now, submitting the form only shows a success message
         in the browser — no email is sent and nothing is saved.
         Here are three common ways to make it actually work, from
         easiest to most flexible:

         OPTION A — Formspree (no backend code, easiest)
           1. Create a free form at https://formspree.io
           2. Change the <form> tag in contact.html to:
              <form id="contactForm" action="https://formspree.io/f/yourFormID" method="POST">
           3. Remove (or keep, doesn't matter) this JS validation —
              Formspree handles the email delivery for you.

         OPTION B — EmailJS (send straight from the browser, no server)
           1. Create a free account at https://www.emailjs.com
           2. Include their SDK script tag in contact.html
           3. Replace the "console.log(data)" line above with:
              emailjs.send("SERVICE_ID", "TEMPLATE_ID", data, "PUBLIC_KEY")
                .then(() => { ...show success... })
                .catch(() => { ...show error... });

         OPTION C — Your own backend (most control, e.g. Node.js + Express)
           1. Build an API endpoint, e.g. POST /api/contact
           2. Replace the "console.log(data)" line above with:

              fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
              })
              .then(function (res) { return res.json(); })
              .then(function (result) {
                // show success message (see below)
              })
              .catch(function (error) {
                // show error message (see below)
              });

           3. On the server, that endpoint would typically:
              - Save the lead to a database (MySQL, PostgreSQL, MongoDB, etc.)
              - Send a notification email to the agency (e.g. via Nodemailer)
              - Optionally send a confirmation email back to the client

         Whichever option you pick, keep the validation code above —
         it makes sure bad/incomplete submissions never get sent.
      ========================================================= */

      // ---- Show success message (placeholder until backend is wired up) ----
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";

      setTimeout(function () {
        formStatus.className = "form-status success";
        formStatus.textContent = "Thanks! Your message has been received. We'll get back to you within one business day.";
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message";
      }, 800); // fake delay so it feels like something happened — remove once real backend is connected
    });
  }

});
