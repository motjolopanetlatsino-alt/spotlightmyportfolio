
"use strict";

/* ==========================================
   PORTFOLIO WEBSITE
   Created by Spotlight (Khanare)
========================================== */

/* FOOTER YEAR */
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

/* ==========================================
   PROJECT FILTERS
========================================== */

document.querySelectorAll(".filter-btn").forEach(button => {

  button.addEventListener("click", () => {

    const filter = button.dataset.filter;

    document.querySelectorAll(".filter-btn").forEach(item => {
      item.classList.toggle("active", item === button);
    });

    document.querySelectorAll(".project-col").forEach(card => {

      const type = card.dataset.type;

      const visible =
        filter === "all" || type === filter;

      card.classList.toggle("d-none", !visible);

    });

  });

});

/* ==========================================
   CONTACT FORM — WHATSAPP
========================================== */

const WHATSAPP_NUMBER = "26658174686";

const contactForm = document.getElementById("contactForm");

if (contactForm) {

  contactForm.addEventListener("submit", event => {

    event.preventDefault();

    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const formNote = document.getElementById("formNote");

    const whatsappMessage = `
Hello, I am contacting you through your portfolio website.

Name: ${name}
Email: ${email}

Enquiry:
${message}

I look forward to hearing from you.
    `.trim();

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

    if (formNote) {
      formNote.textContent = "Opening WhatsApp to send your enquiry...";
    }

    window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );

  });

}

/* ==========================================
   OPTIONAL DIRECT WHATSAPP BUTTONS
========================================== */

document.querySelectorAll("[data-whatsapp]").forEach(button => {

  button.addEventListener("click", () => {

    const message =
      button.dataset.message ||
      "Hello, I would like to enquire about your services.";

    const url =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");

  });

});

/* ==========================================
   SMOOTH SCROLL FOR INTERNAL LINKS
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(link => {

  link.addEventListener("click", event => {

    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);

    if (!target) return;

    event.preventDefault();

    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  });

});
