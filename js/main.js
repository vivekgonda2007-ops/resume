/* ==========================================================================
   Resume & Bio-Data Website — Interactive JavaScript & jQuery
   ========================================================================== */

(function ($) {
  "use strict";

  $(function () {
    // 1. Dynamic footer year & time-based greeting
    const currentYear = new Date().getFullYear();
    $("#current-year").text(currentYear);

    const hour = new Date().getHours();
    let greeting = "Welcome";
    if (hour < 12) {
      greeting = "Good Morning";
    } else if (hour < 17) {
      greeting = "Good Afternoon";
    } else {
      greeting = "Good Evening";
    }
    $("#dynamic-greeting").text(greeting + " — Interactive Web Portfolio");

    // 2. Theme Toggle (Light / Dark) with localStorage persistence
    const savedTheme = localStorage.getItem("portfolio-theme") || "light";
    applyTheme(savedTheme);

    $("#theme-toggle").on("click", function () {
      const currentTheme = $("html").attr("data-theme") === "dark" ? "dark" : "light";
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      localStorage.setItem("portfolio-theme", nextTheme);
    });

    function applyTheme(theme) {
      $("html").attr("data-theme", theme);
      const label = theme === "dark" ? "Light Mode" : "Dark Mode";
      $("#theme-toggle").text(label);
    }

    // 3. Mobile Navigation Toggle (jQuery slideToggle)
    $("#menu-toggle").on("click", function () {
      const $nav = $("#primary-nav");
      $nav.slideToggle(180, function () {
        $nav.toggleClass("open");
      });
      const expanded = $(this).attr("aria-expanded") === "true";
      $(this).attr("aria-expanded", String(!expanded));
    });

    // 4. Print Button (Resume & Bio-data pages)
    $(".print-page-btn").on("click", function () {
      window.print();
    });

    // 5. Resume: Skill Category Filter (jQuery)
    $(".filter-btn").on("click", function () {
      const category = $(this).data("filter");
      $(".filter-btn").removeClass("active");
      $(this).addClass("active");

      if (category === "all") {
        $(".skill-item").fadeIn(180);
      } else {
        $(".skill-item").hide();
        $('.skill-item[data-category="' + category + '"]').fadeIn(180);
      }
    });

    // 6. Resume: Expand / Collapse Project Details (jQuery slideToggle)
    $(".toggle-project-btn").on("click", function () {
      const $btn = $(this);
      const $details = $btn.closest(".project-card").find(".project-details");
      $details.slideToggle(200, function () {
        const isVisible = $details.is(":visible");
        $btn.text(isVisible ? "Hide Details" : "View Details");
      });
    });

    // 7. Bio-Data: Section Accordion & Live Search Filter
    $(".accordion-header").on("click", function () {
      const $body = $(this).closest(".card").find(".accordion-body");
      const $indicator = $(this).find(".accordion-indicator");
      $body.slideToggle(200, function () {
        $indicator.text($body.is(":visible") ? "−" : "+");
      });
    });

    $("#expand-all-bio").on("click", function () {
      $(".accordion-body").slideDown(180);
      $(".accordion-indicator").text("−");
    });

    $("#collapse-all-bio").on("click", function () {
      $(".accordion-body").slideUp(180);
      $(".accordion-indicator").text("+");
    });

    $("#bio-search").on("keyup", function () {
      const query = $(this).val().toLowerCase().trim();
      $(".bio-searchable tr").each(function () {
        const rowText = $(this).text().toLowerCase();
        $(this).toggle(rowText.indexOf(query) !== -1);
      });
    });

    // 8. Contact Form: Client-side Validation & Real Email Delivery (FormSubmit + mailto fallback)
    $("#contact-form").on("submit", function (event) {
      event.preventDefault();
      let isValid = true;

      $(".field-error").text("");
      $("#form-success").hide().empty();
      $("#form-error").hide().empty();

      const $form = $(this);
      const formEl = this;
      const $submitBtn = $("#submit-contact-btn");
      const recipientEmail = $.trim($form.attr("data-recipient-email") || "");

      const name = $.trim($("#sender-name").val());
      const email = $.trim($("#sender-email").val());
      const subject = $.trim($("#sender-subject").val());
      const message = $.trim($("#sender-message").val());

      if (name.length < 2) {
        $("#error-name").text("Please enter your full name (at least 2 characters).");
        isValid = false;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        $("#error-email").text("Please enter a valid email address.");
        isValid = false;
      }

      if (!subject) {
        $("#error-subject").text("Please select an inquiry subject.");
        isValid = false;
      }

      if (message.length < 10) {
        $("#error-message").text("Please write a message of at least 10 characters.");
        isValid = false;
      }

      if (!isValid) {
        return;
      }

      const mailtoHref =
        "mailto:" +
        encodeURIComponent(recipientEmail || "vivek.gonda@example.com") +
        "?subject=" +
        encodeURIComponent("Portfolio Inquiry (" + subject + ") from " + name) +
        "&body=" +
        encodeURIComponent(
          "Name: " + name + "\nReply-To: " + email + "\n\nMessage:\n" + message
        );

      if (!recipientEmail || recipientEmail.endsWith("@example.com")) {
        $("#form-error")
          .html(
            'No real recipient email is set yet. Replace <code>vivek.gonda@example.com</code> in <code>contact.html</code> (<code>data-recipient-email</code>) with your real email address to receive messages.'
          )
          .fadeIn(200);
        return;
      }

      if (window.location.protocol === "file:") {
        $("#form-error")
          .html(
            'Background email sending requires running via a web server (like VS Code <strong>Live Server</strong> or cloud hosting). <a href="' +
              mailtoHref +
              '">Click here to send using your Email app instead</a>.'
          )
          .fadeIn(200);
        return;
      }

      $submitBtn.prop("disabled", true).text("Sending...");

      $.ajax({
        url: "https://formsubmit.co/ajax/" + encodeURIComponent(recipientEmail),
        method: "POST",
        dataType: "json",
        headers: {
          Accept: "application/json"
        },
        data: {
          name: name,
          email: email,
          inquiry_type: subject,
          message: message,
          _subject: "New Portfolio Message: " + subject
        }
      })
        .done(function () {
          $("#form-success")
            .text(
              "Thank you, " +
                name +
                "! Your message has been sent to " +
                recipientEmail +
                ". (If this is your first test, check your inbox/spam for FormSubmit's one-time activation link.)"
            )
            .fadeIn(220);
          formEl.reset();
        })
        .fail(function () {
          $("#form-error")
            .html(
              'Could not send automatically right now. <a href="' +
                mailtoHref +
                '">Click here to send via your Email app</a>.'
            )
            .fadeIn(200);
        })
        .always(function () {
          $submitBtn.prop("disabled", false).text("Send Message");
        });
    });
  });
})(jQuery);