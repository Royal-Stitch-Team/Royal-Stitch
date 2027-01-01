const contactOverlay = $("#contact-modal");

  if (contactOverlay) {
    const inquiryForm = $("#contact-inquiry-form");
    const formFields = $("#modal-form-fields");
    const formError = $("#form-error");
    const notification = $("#contact-notification");
    let notificationTimer;

    // field(name, label, type, placeholder, extra settings)
    const field = (name, label, type = "text", placeholder = "", extra = {}) => ({
      name,
      label,
      type,
      placeholder,
      required: true,
      ...extra,
    });

    const optional = { required: false };
    const wide = { fullWidth: true };

    // Fields used by more than one form
    const fullName = field("fullName", "Full Name", "text", "Enter your full name");
    const email = field("email", "Email Address", "email", "Enter your email address");
    const phone = field("phone", "Phone Number", "tel", "Enter your phone number");
    const eventDate = field("eventDate", "Event Date", "date", "", optional);
    const message = (label, placeholder, extra) =>
      field("message", label, "textarea", placeholder, { ...wide, ...extra });

    const forms = {
      product: {
        title: "Product Inquiry",
        description: "Interested in something from our collections? Tell us what you'd like to know.",
        button: "Submit Inquiry",
        fields: [
          fullName,
          email,
          { ...phone, ...optional },
          field("product", "Product or Fabric of Interest", "text", "Enter product or fabric name", wide),
          message("Your Question", "Tell us what you'd like to know..."),
        ],
      },
      custom: {
        title: "Custom Outfit Inquiry",
        description: "Let's hear about the outfit you have in mind.",
        button: "Submit Inquiry",
        fields: [
          fullName,
          email,
          phone,
          field("outfitType", "Type of Outfit", "select", "Select outfit type", {
            options: ["Native Wear", "Traditional Occasion Wear", "Corporate Wear", "Casual Wear", "Other"],
          }),
          field("occasion", "Occasion", "text", "e.g. Wedding, Birthday, Event"),
          eventDate,
          field("style", "Preferred Style", "text", "Describe your preferred style", { ...optional, ...wide }),
          message("Additional Details", "Tell us more about your outfit ideas...", optional),
        ],
      },
      order: {
        title: "Order Assistance",
        description: "We're here to help with your existing order.",
        button: "Submit Request",
        fields: [
          fullName,
          email,
          field("orderNumber", "Order Number", "text", "Enter your order number", wide),
          field("assistance", "Type of Assistance", "select", "Select assistance type", {
            ...wide,
            options: ["Order Status", "Delivery Information", "Payment Enquiry", "Order Modification", "Other"],
          }),
          message("How Can We Help?", "Explain the issue or assistance you need..."),
        ],
      },
      general: {
        title: "General Inquiry",
        description: "Have a question that doesn't fit the other categories? We'd love to hear from you.",
        button: "Send Message",
        fields: [
          fullName,
          email,
          field("subject", "Subject", "text", "What is your question about?", wide),
          message("Your Message", "Write your message here..."),
        ],
      },
      consultation: {
        title: "Book a Style Consultation",
        description: "Tell us about your upcoming occasion and how we can help you find your style.",
        button: "Request Consultation",
        fields: [
          fullName,
          email,
          phone,
          field("occasion", "Occasion", "text", "e.g. Wedding, Birthday, Gala"),
          eventDate,
          field("consultationType", "Preferred Consultation Method", "select", "Select consultation method", {
            ...wide,
            options: ["In-person", "Virtual"],
          }),
          field("consultationNeeds", "What Would You Like Help With?", "select", "Select an option", {
            ...wide,
            options: [
              "Outfit Selection",
              "Fabric Selection",
              "Colour Coordination",
              "Complete Outfit Styling",
              "Other",
            ],
          }),
          field("preferredDate", "Preferred Consultation Date", "date", "", optional),
          message("Additional Details", "Tell us more about your plans or preferences...", optional),
        ],
      },
    };

    function createField({ name, label, type, placeholder, required, fullWidth, options }) {
      const wrapper = document.createElement("div");
      wrapper.className = fullWidth ? "form-field full-width" : "form-field";

      const isInput = type !== "textarea" && type !== "select";
      const input = document.createElement(isInput ? "input" : type);

      if (type === "select") {
        const first = new Option(placeholder, "", true, true);
        first.disabled = true;
        input.append(first, ...options.map((text) => new Option(text)));
      } else {
        if (isInput) input.type = type;
        input.placeholder = placeholder;
      }

      Object.assign(input, { id: `contact-${name}`, name, required });
      if (type === "date") input.min = new Date().toLocaleDateString("en-CA");

      const labelElement = document.createElement("label");
      labelElement.htmlFor = input.id;
      labelElement.textContent = required ? `${label} *` : label;

      wrapper.append(labelElement, input);
      return wrapper;
    }

    function resetForm() {
      inquiryForm.reset();
      formError.hidden = true;
      formError.textContent = "";
    }

    const contactModal = createModal(
      contactOverlay,
      "is-open",
      "modal-open",
      "[data-close-modal]",
      resetForm,
    );

    function openForm(type, trigger) {
      const config = forms[type];
      if (!config) return;

      resetForm();
      $("#modal-title").textContent = config.title;
      $("#modal-description").textContent = config.description;
      $("#modal-submit").innerHTML =
        `${config.button} <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>`;
      formFields.replaceChildren(...config.fields.map(createField));

      contactModal.open(trigger);
    }

    onClick("[data-inquiry]", (button) => openForm(button.dataset.inquiry, button));
    onClick("[data-open-consultation]", (button) => openForm("consultation", button));

    inquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!inquiryForm.reportValidity()) return;

      const title = $("#modal-title").textContent;
      contactModal.close();

      clearTimeout(notificationTimer);
      $("#notification-message").textContent =
        `${title}: Form validated. Online submission is not connected yet.`;
      notification.hidden = false;
      notificationTimer = setTimeout(() => (notification.hidden = true), 6000);
    });
  }