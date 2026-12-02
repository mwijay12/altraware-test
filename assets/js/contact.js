/* ALTRAWARE — privacy-forward contact form: opens email draft locally */
(function () {
  "use strict";
  var form = document.getElementById("contact-form");
  if (!form) return;
  var status = document.getElementById("form-status");
  var query = new URLSearchParams(window.location.search);
  var service = query.get("service");
  var packageName = query.get("package");
  var estimate = query.get("estimate");
  var select = document.getElementById("service");
  var packageMap = { "web-starter": "Website", "growth-site": "Website", "pro-portal": "Website" };
  var serviceMap = { website: "Website", app: "Mobile or web app", system: "Business system", hosting: "Hosting or maintenance", maintenance: "Hosting or maintenance" };
  if (select && packageMap[packageName]) select.value = packageMap[packageName];
  if (select && serviceMap[service]) select.value = serviceMap[service];
  if (estimate) {
    var message = document.getElementById("message");
    if (message) message.value = "Please discuss this estimate with me: " + estimate + "\n\nMy project details: ";
  }
  if (packageName) {
    var msg = document.getElementById("message");
    if (msg && !msg.value) msg.value = "I'm interested in the " + packageName.replace(/-/g, " ") + " package.\n\nMy project details: ";
  }
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    var data = new FormData(form);
    var subject = "Project enquiry — " + (data.get("service") || "Altraware Technology");
    var body = ["Habari Altraware,", "", "I'd like to talk about a project.", "", "Name: " + data.get("name"), "Organisation: " + (data.get("organisation") || "—"), "Email: " + data.get("email"), "Phone / WhatsApp: " + (data.get("phone") || "—"), "Service: " + (data.get("service") || "Not selected"), "", "Project details:", data.get("message"), "", "Asante."].join("\n");
    if (status) status.textContent = "Your email app should open with the project details. Nothing was submitted to this website.";
    window.location.href = "mailto:altrawaretechnology@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  });
})();