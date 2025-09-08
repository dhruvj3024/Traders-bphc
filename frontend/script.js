// Hamburger menu toggle
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");
if(navToggle && navMenu) {
  navToggle.onclick = function() {
    navMenu.classList.toggle("open");
  };
}

// Dark mode toggle
const darkBtn = document.getElementById("dark-toggle");
darkBtn && darkBtn.addEventListener("click", function() {
  if(document.body.getAttribute("data-theme") === "dark") {
    document.body.removeAttribute("data-theme");
  } else {
    document.body.setAttribute("data-theme", "dark");
  }
});

// Dynamic fetch for events (on events.html)
if(document.getElementById("events-list")) {
  fetch("/events")
    .then(response => response.json())
    .then(events => {
      document.getElementById("events-list").innerHTML = events.map(e =>
        `<div class="event-card">
          <h3>${e.title}</h3>
          <p><strong>Date:</strong> ${e.date}</p>
          <p>${e.description}</p>
        </div>`
      ).join('');
    });
}

// Dynamic fetch for members (on about.html)
if(document.getElementById("members")) {
  fetch("/members")
    .then(response => response.json())
    .then(members => {
      document.getElementById("members").innerHTML = members.map(m =>
        `<div class="member-card">
          <strong>${m.name}</strong><br>
          <span>${m.role}</span>
        </div>`
      ).join('');
    });
}

// Contact form POST (on contact.html)
if(document.getElementById("contact-form")) {
  document.getElementById("contact-form").addEventListener("submit", async function(e){
    e.preventDefault();
    const form = e.target;
    const data = {
      name: form.name.value,
      email: form.email.value,
      message: form.message.value
    };
    const res = await fetch("/contact", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(data)
    });
    const resp = await res.json();
    document.getElementById("form-response").innerText = resp.status || resp.error;
    form.reset();
  });
}
