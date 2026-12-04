/* ==========================================================================
   CreativeXpressions — Site behaviour
   Language toggle, mobile nav, schedule tabs, calendar, forms, share links.
   No build step, no external dependencies.
   ========================================================================== */

(function () {
  "use strict";

  /* ---------------- i18n ---------------- */
  var translations = {
    nl: {
      nav_home: "Home",
      nav_about: "Over mij",
      nav_styles: "Dansstijlen",
      nav_schedule: "Rooster &amp; prijzen",
      nav_calendar: "Kalender",
      nav_videos: "Video's",
      nav_signup: "Aanmelden",
      nav_contact: "Contact",

      hero_eyebrow: "Christelijke dansschool",
      hero_title_pre: "Soul",
      hero_title_amp: "&",
      hero_title_post: "Body",
      hero_lead: "CreativeXpressions is een christelijke dansschool waar professionele techniek en oprechte aanbidding samenkomen. Voor kinderen, jongeren, volwassenen en senioren.",
      hero_cta_signup: "Meld je aan voor een proefles",
      hero_cta_schedule: "Bekijk rooster &amp; prijzen",
      hero_quote: "“Ik wil mensen zien dansen op muziek die opbouwt en hoop geeft.”",
      hero_quote_cite: "Nadia Conner, oprichter",

      about_eyebrow: "Mijn verhaal",
      about_title: "Waarom CreativeXpressions bestaat",
      about_p1: "Als klein meisje op St. Maarten wilde ik turnen, maar er waren geen turnscholen. Mijn moeder zette me op dansles en vanaf dat moment was ik niet meer te stoppen. Vanaf mijn zestiende gaf ik zelf les.",
      about_p2: "In de kerk waar ik opgroeide was weinig ruimte voor dans. Dat heb ik altijd gemist. Bij CreativeXpressions leer je bewust, veilig en met respect met je lichaam om te gaan. Geen prestatiedruk of competitie, wel techniek, gezondheid en geloofsbeleving.",
      about_quote: "“Ik had mijn droom van een eigen dansschool bijna opgegeven. Met veel steun en geloof pak ik het nu weer op.”",
      about_p3: "CreativeXpressions is ontstaan vanuit mijn passie voor dans, geloof en het verlangen om mensen een veilige plek te bieden waar zij zichzelf mogen uiten. Ik leer dansers om bewust, veilig en met respect met hun lichaam om te gaan &mdash; als een geschenk, een tempel. Geen prestatiedruk, geen uiterlijk, geen competitie: wel techniek, gezondheid, persoonlijke expressie en geloofsbeleving.",

      balance_title: "De Soul &amp; Body-balans",
      balance_1_title: "Techniek & gezondheid",
      balance_1_text: "Warming-up voor mobiliteit en blessurepreventie.",
      balance_2_title: "Geloofsbeleving",
      balance_2_text: "Bijbelse dansinterpretatie en choreografie.",
      balance_3_title: "Een veilige plek",
      balance_3_text: "Geen oordeel. Je danst vanuit je hart.",

      styles_eyebrow: "Het aanbod",
      styles_title: "Twee avonden, twee werelden",
      styles_lead: "Elke les begint met een warming-up voor techniek en blessurepreventie, daarna werken we aan Bijbelse dansinterpretatie en choreografie.",
      tue_day: "Dinsdag",
      tue_title: "Modern, Jazz & Lyrical Fusion",
      tue_music: "Muziek: worship, gospel, jazz",
      thu_day: "Donderdag",
      thu_title: "Urban, Afro & Streetdance Fusion",
      thu_music: "Muziek: Christian hip-hop, R&amp;B, Afrobeats",

      schedule_eyebrow: "Rooster &amp; prijzen",
      schedule_title: "Vind jouw les",
      schedule_lead: "Prijzen per maand. Kies je leeftijdsgroep en meld je aan voor een proefles.",
      schedule_start_date: "Lessen starten op 5 januari 2027",
      tab_tue: "Dinsdag",
      tab_thu: "Donderdag",
      th_time: "Tijd",
      th_class: "Les",
      th_age: "Leeftijd",
      th_rate: "Per maand",

      cal_eyebrow: "Plan je les in",
      cal_title: "Kalender",
      cal_lead: "Onze vaste lesdagen zijn dinsdag en donderdag. Kijk in de kalender welke dag voor jouw leeftijdsgroep past.",
      cal_legend_tue: "Dinsdag &mdash; Modern/Jazz",
      cal_legend_thu: "Donderdag &mdash; Fusion",
      cal_legend_holiday: "Geen les",
      cal_legend_start: "Eerste les: 5 januari",
      cal_start_tag: "Start",
      cal_prev: "Vorige maand",
      cal_next: "Volgende maand",

      videos_eyebrow: "Bekijk & beleef",
      videos_title: "Video's",
      videos_lead: "Een impressie van onze lessen, choreografieën en optredens op YouTube.",
      video_watch: "Bekijk op YouTube",

      signup_eyebrow: "Doe mee",
      signup_title: "Meld je aan voor een proefles",
      signup_lead: "Meld je aan en we nemen binnen twee werkdagen contact op om je in de juiste groep te plaatsen.",
      signup_step1_t: "Vul je gegevens in",
      signup_step1_d: "Naam, contact en leeftijd van de danser.",
      signup_step2_t: "Kies je dag",
      signup_step2_d: "Dinsdag of donderdag, passend bij de leeftijd.",
      signup_step3_t: "Wij bevestigen je plek",
      signup_step3_d: "Inclusief de eerstvolgende startdatum.",

      form_name: "Volledige naam",
      form_email: "E-mailadres",
      form_phone: "Telefoonnummer",
      form_age: "Leeftijd danser",
      form_day: "Voorkeursdag",
      form_day_tue: "Dinsdag &mdash; Modern/Jazz Fusion",
      form_day_thu: "Donderdag &mdash; Urban/Afro Fusion",
      form_message: "Bericht (optioneel)",
      form_message_ph: "Vertel ons iets over de danser of stel een vraag...",
      form_consent: "Ik geef toestemming om benaderd te worden over de lessen en het aanmeldproces.",
      form_submit_signup: "Verstuur aanmelding",
      form_required: "* Verplicht veld",
      form_success_signup: "Bedankt voor je aanmelding! We nemen binnen twee werkdagen contact met je op.",
      form_error_generic: "Controleer de gemarkeerde velden en probeer het opnieuw.",

      contact_eyebrow: "Contact",
      contact_title: "Neem contact op",
      contact_lead: "Vragen over de lessen, workshops of samenwerkingen? Stuur een bericht.",
      contact_loc_title: "Locatie",
      contact_loc_text: "Operetteweg 41, 1323 VK Almere",
      contact_hours_title: "Lesdagen",
      contact_hours_text: "Dinsdag & donderdag, 10:00 &ndash; 21:00",
      contact_email_title: "E-mail",
      form_subject: "Onderwerp",
      form_contact_message: "Bericht",
      form_contact_message_ph: "Waar kunnen we je mee helpen?",
      form_submit_contact: "Verstuur bericht",
      form_success_contact: "Bedankt voor je bericht! We reageren zo snel mogelijk.",
      share_label: "Deel deze pagina",

      hero_kicker: "Christelijke dansschool in Almere",
      hero_badge: "Lessen starten 5 januari 2027 · Operetteweg 41",
      hero_h1_pre: "Dans met je",
      hero_h1_em: "hele hart",
      fact_1_t: "Dinsdag &amp; donderdag",
      fact_1_d: "Vaste lesavonden",
      fact_2_t: "Vanaf 2 jaar",
      fact_2_d: "Peuters tot volwassenen",
      fact_3_t: "Vanaf €24 per maand",
      fact_3_d: "Per leeftijdsgroep",
      fact_4_t: "Christelijke muziek",
      fact_4_d: "Worship, gospel, Afrobeats",
      styles_title_pre: "Twee avonden,",
      styles_title_em: "twee werelden",
      tue_desc: "Vloeiende, expressieve dans op worship, gospel en jazz.",
      thu_desc: "Energieke dans op Christian hip-hop, R&amp;B en Afrobeats.",
      schedule_note: "Geen les tijdens schoolvakanties.",
      schedule_note_link: "Bekijk de kalender",
      signup_title_pre: "Kom een",
      signup_title_em: "proefles",
      signup_title_post: "meedansen",
      footer_visit: "Bezoek",
      footer_hours: "Di &amp; do, 10:00–21:00",
      footer_tagline: "Christelijke danslessen waar techniek, expressie en geloof samenkomen.",
      footer_menu: "Menu",
      footer_classes: "Lessen",
      footer_follow: "Volg ons",
      footer_rights: "Alle rechten voorbehouden.",
      footer_credit: "Gemaakt met liefde voor dans en geloof."
    },
    en: {
      nav_home: "Home",
      nav_about: "About",
      nav_styles: "Dance styles",
      nav_schedule: "Schedule &amp; rates",
      nav_calendar: "Calendar",
      nav_videos: "Videos",
      nav_signup: "Sign up",
      nav_contact: "Contact",

      hero_eyebrow: "Christian dance school",
      hero_title_pre: "Soul",
      hero_title_amp: "&",
      hero_title_post: "Body",
      hero_lead: "CreativeXpressions is a Christian dance school where professional technique and heartfelt worship come together. For children, teens, adults and seniors.",
      hero_cta_signup: "Sign up for a trial class",
      hero_cta_schedule: "View schedule &amp; rates",
      hero_quote: "“I want to see people dance to music that builds up and gives hope.”",
      hero_quote_cite: "Nadia Conner, founder",

      about_eyebrow: "My story",
      about_title: "Why CreativeXpressions exists",
      about_p1: "As a little girl on St. Maarten I wanted to do gymnastics, but there were no gymnastics schools. My mother enrolled me in dance class and from that moment I couldn't be stopped. I began teaching at sixteen.",
      about_p2: "In the church where I grew up there was little room for dance. I always missed that. At CreativeXpressions you learn to treat your body with awareness, safety and respect. No pressure to perform or compete, but technique, health and faith.",
      about_quote: "“I had almost given up my dream of my own dance school. With a lot of support and faith, I'm picking it back up.”",
      about_p3: "CreativeXpressions grew out of my passion for dance and faith, and my desire to offer people a safe place to express themselves. I teach dancers to treat their bodies with awareness, safety and respect &mdash; as a gift, a temple. No pressure to perform, no focus on appearance, no competition: instead, technique, health, personal expression and faith.",

      balance_title: "The Soul &amp; Body balance",
      balance_1_title: "Technique & health",
      balance_1_text: "A warm-up for mobility and injury prevention.",
      balance_2_title: "Faith in motion",
      balance_2_text: "Biblical dance interpretation and choreography.",
      balance_3_title: "A safe place",
      balance_3_text: "No judgement. You dance from the heart.",

      styles_eyebrow: "What we offer",
      styles_title: "Two evenings, two worlds",
      styles_lead: "Every class starts with a warm-up for technique and injury prevention, then we work on biblical dance interpretation and choreography.",
      tue_day: "Tuesday",
      tue_title: "Modern, Jazz & Lyrical Fusion",
      tue_music: "Music: worship, gospel, jazz",
      thu_day: "Thursday",
      thu_title: "Urban, Afro & Streetdance Fusion",
      thu_music: "Music: Christian hip-hop, R&amp;B, Afrobeats",

      schedule_eyebrow: "Schedule &amp; rates",
      schedule_title: "Find your class",
      schedule_lead: "Monthly rates. Pick your age group and sign up for a trial class.",
      schedule_start_date: "Classes start January 5, 2027",
      tab_tue: "Tuesday",
      tab_thu: "Thursday",
      th_time: "Time",
      th_class: "Class",
      th_age: "Age",
      th_rate: "Per month",

      cal_eyebrow: "Plan your class",
      cal_title: "Calendar",
      cal_lead: "Our regular class days are Tuesday and Thursday. Check the calendar to see which day fits your age group.",
      cal_legend_tue: "Tuesday &mdash; Modern/Jazz",
      cal_legend_thu: "Thursday &mdash; Fusion",
      cal_legend_holiday: "No class",
      cal_legend_start: "First class: January 5",
      cal_start_tag: "Start",
      cal_prev: "Previous month",
      cal_next: "Next month",

      videos_eyebrow: "Watch & experience",
      videos_title: "Videos",
      videos_lead: "A glimpse of our classes, choreography and performances on YouTube.",
      video_watch: "Watch on YouTube",

      signup_eyebrow: "Join us",
      signup_title: "Sign up for a trial class",
      signup_lead: "Sign up and we'll get in touch within two working days to place you in the right group.",
      signup_step1_t: "Share your details",
      signup_step1_d: "Name, contact details and the dancer's age.",
      signup_step2_t: "Choose your day",
      signup_step2_d: "Tuesday or Thursday, matched to the age group.",
      signup_step3_t: "We confirm your spot",
      signup_step3_d: "Including the next start date.",

      form_name: "Full name",
      form_email: "Email address",
      form_phone: "Phone number",
      form_age: "Dancer's age",
      form_day: "Preferred day",
      form_day_tue: "Tuesday &mdash; Modern/Jazz Fusion",
      form_day_thu: "Thursday &mdash; Urban/Afro Fusion",
      form_message: "Message (optional)",
      form_message_ph: "Tell us about the dancer, or ask a question...",
      form_consent: "I agree to be contacted about classes and the sign-up process.",
      form_submit_signup: "Send sign-up",
      form_required: "* Required field",
      form_success_signup: "Thanks for signing up! We'll get back to you within two working days.",
      form_error_generic: "Please check the highlighted fields and try again.",

      contact_eyebrow: "Contact",
      contact_title: "Get in touch",
      contact_lead: "Questions about classes, workshops or collaborations? Send us a message.",
      contact_loc_title: "Location",
      contact_loc_text: "Operetteweg 41, 1323 VK Almere",
      contact_hours_title: "Class days",
      contact_hours_text: "Tuesday & Thursday, 10:00 &ndash; 21:00",
      contact_email_title: "Email",
      form_subject: "Subject",
      form_contact_message: "Message",
      form_contact_message_ph: "How can we help?",
      form_submit_contact: "Send message",
      form_success_contact: "Thanks for your message! We'll respond as soon as we can.",
      share_label: "Share this page",

      hero_kicker: "Christian dance school in Almere",
      hero_badge: "Classes start January 5, 2027 · Operetteweg 41",
      hero_h1_pre: "Dance with your",
      hero_h1_em: "whole heart",
      fact_1_t: "Tuesday &amp; Thursday",
      fact_1_d: "Regular class evenings",
      fact_2_t: "From age 2",
      fact_2_d: "Toddlers to adults",
      fact_3_t: "From €24 per month",
      fact_3_d: "By age group",
      fact_4_t: "Christian music",
      fact_4_d: "Worship, gospel, Afrobeats",
      styles_title_pre: "Two evenings,",
      styles_title_em: "two worlds",
      tue_desc: "Flowing, expressive dance to worship, gospel and jazz.",
      thu_desc: "Energetic dance to Christian hip-hop, R&amp;B and Afrobeats.",
      schedule_note: "No classes during school holidays.",
      schedule_note_link: "View the calendar",
      signup_title_pre: "Come dance a",
      signup_title_em: "trial class",
      signup_title_post: "with us",
      footer_visit: "Visit",
      footer_hours: "Tue &amp; Thu, 10:00–21:00",
      footer_tagline: "Christian dance classes where technique, expression and faith meet.",
      footer_menu: "Menu",
      footer_classes: "Classes",
      footer_follow: "Follow us",
      footer_rights: "All rights reserved.",
      footer_credit: "Made with love for dance and faith."
    }
  };

  var currentLang = "nl";

  function applyTranslations(lang) {
    currentLang = lang;
    var dict = translations[lang];
    document.documentElement.setAttribute("lang", lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-ph");
      if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });
    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-title");
      if (dict[key] !== undefined) {
        el.setAttribute("title", dict[key]);
        el.setAttribute("aria-label", dict[key]);
      }
    });

    document.querySelectorAll(".lang-toggle button").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });

    renderCalendar();
  }

  document.querySelectorAll(".lang-toggle button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyTranslations(btn.getAttribute("data-lang"));
    });
  });

  /* ---------------- Mobile nav ---------------- */
  var navToggle = document.querySelector(".nav-toggle");
  var mainNav = document.querySelector(".main-nav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------------- Schedule tabs ---------------- */
  var tabButtons = document.querySelectorAll(".schedule-tabs button");
  var dayPanels = document.querySelectorAll(".day-panel");
  tabButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      tabButtons.forEach(function (b) { b.setAttribute("aria-selected", "false"); });
      btn.setAttribute("aria-selected", "true");
      var target = btn.getAttribute("data-target");
      dayPanels.forEach(function (panel) {
        panel.hidden = panel.id !== target;
      });
    });
  });

  /* ---------------- Calendar ---------------- */
  var calState = { date: new Date() };
  var monthFormatterNl = new Intl.DateTimeFormat("nl-NL", { month: "long", year: "numeric" });
  var monthFormatterEn = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" });

  var launchDateIso = "2027-01-05";
  // Before launch, open the calendar on the launch month instead of a month of blocked dates
  if (isoDateStr(new Date()) < launchDateIso) {
    calState.date = new Date(2027, 0, 1);
  }
  function isoDateStr(date) {
    return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
  }
  var schoolHolidays = [
    { start: "2026-10-10", end: "2026-10-18", nl: "Herfstvakantie", en: "Autumn break" },
    { start: "2026-12-19", end: "2027-01-03", nl: "Kerstvakantie", en: "Christmas break" }
  ];

  function isoDate(date) {
    return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
  }

  function holidayForDate(date) {
    var iso = isoDate(date);
    if (iso < launchDateIso) {
      return { nl: "Nog niet beschikbaar", en: "Not yet available" };
    }
    for (var i = 0; i < schoolHolidays.length; i++) {
      if (iso >= schoolHolidays[i].start && iso <= schoolHolidays[i].end) return schoolHolidays[i];
    }
    return null;
  }

  function renderCalendar() {
    var grid = document.querySelector(".calendar-grid");
    var heading = document.querySelector(".calendar-head h3");
    if (!grid || !heading) return;

    var year = calState.date.getFullYear();
    var month = calState.date.getMonth();
    heading.textContent = (currentLang === "nl" ? monthFormatterNl : monthFormatterEn).format(calState.date);

    var dowLabels = currentLang === "nl"
      ? ["Ma", "Di", "Wo", "Do", "Vr", "Za", "Zo"]
      : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    grid.innerHTML = "";
    dowLabels.forEach(function (label) {
      var el = document.createElement("div");
      el.className = "dow";
      el.textContent = label;
      grid.appendChild(el);
    });

    var firstDay = new Date(year, month, 1);
    var startOffset = (firstDay.getDay() + 6) % 7; // Monday = 0
    var daysInMonth = new Date(year, month + 1, 0).getDate();
    var today = new Date();

    for (var i = 0; i < startOffset; i++) {
      var empty = document.createElement("div");
      empty.className = "day-cell empty";
      grid.appendChild(empty);
    }

    for (var d = 1; d <= daysInMonth; d++) {
      var cell = document.createElement("div");
      var cellDate = new Date(year, month, d);
      var weekday = cellDate.getDay(); // 0 Sun ... 2 Tue, 4 Thu
      var holiday = holidayForDate(cellDate);
      var classes = ["day-cell"];
      if (holiday) {
        classes.push("holiday");
        cell.title = currentLang === "nl" ? holiday.nl : holiday.en;
      } else {
        if (weekday === 2) classes.push("class-day", "tue");
        if (weekday === 4) classes.push("class-day", "thu");
      }
      if (cellDate.toDateString() === today.toDateString()) classes.push("today");
      var isStart = isoDate(cellDate) === launchDateIso;
      if (isStart) {
        classes.push("start-day");
        cell.title = translations[currentLang].cal_legend_start;
      }
      cell.className = classes.join(" ");
      cell.textContent = String(d);
      if (isStart) {
        var tag = document.createElement("span");
        tag.className = "start-tag";
        tag.textContent = translations[currentLang].cal_start_tag;
        cell.appendChild(tag);
      }
      grid.appendChild(cell);
    }
  }

  var prevBtn = document.querySelector(".calendar-nav .prev");
  var nextBtn = document.querySelector(".calendar-nav .next");
  if (prevBtn) prevBtn.addEventListener("click", function () {
    calState.date = new Date(calState.date.getFullYear(), calState.date.getMonth() - 1, 1);
    renderCalendar();
  });
  if (nextBtn) nextBtn.addEventListener("click", function () {
    calState.date = new Date(calState.date.getFullYear(), calState.date.getMonth() + 1, 1);
    renderCalendar();
  });

  /* ---------------- Forms ---------------- */
  function validateField(field) {
    var input = field.querySelector("input, select, textarea");
    if (!input) return true;
    var errorEl = field.querySelector(".error-msg");
    var valid = input.checkValidity();
    field.classList.toggle("has-error", !valid);
    if (errorEl) {
      errorEl.textContent = valid ? "" : (input.validationMessage || "");
    }
    return valid;
  }

  function wireForm(formId, statusId, successKey, formType) {
    var form = document.getElementById(formId);
    var status = document.getElementById(statusId);
    if (!form) return;

    form.querySelectorAll(".field").forEach(function (field) {
      var input = field.querySelector("input, select, textarea");
      if (!input) return;
      input.addEventListener("blur", function () { validateField(field); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var fields = form.querySelectorAll(".field");
      var allValid = true;
      fields.forEach(function (field) {
        if (!validateField(field)) allValid = false;
      });

      status.classList.remove("show", "success", "error");
      if (!allValid) {
        status.textContent = translations[currentLang].form_error_generic;
        status.classList.add("show", "error");
        return;
      }

      var submitBtn = form.querySelector("button[type=submit]");
      if (submitBtn) submitBtn.disabled = true;

      var data = Object.fromEntries(new FormData(form).entries());
      data.formType = formType;

      fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
        .then(function (res) {
          if (!res.ok) throw new Error("Request failed");
          status.textContent = translations[currentLang][successKey];
          status.classList.add("show", "success");
          form.reset();
        })
        .catch(function () {
          status.textContent = translations[currentLang].form_error_generic;
          status.classList.add("show", "error");
        })
        .finally(function () {
          if (submitBtn) submitBtn.disabled = false;
        });
    });
  }

  wireForm("signup-form", "signup-status", "form_success_signup", "signup");
  wireForm("contact-form", "contact-status", "form_success_contact", "contact");

  /* ---------------- Share buttons ---------------- */
  function initShareButtons() {
    var pageUrl = encodeURIComponent(window.location.href);
    var pageTitle = encodeURIComponent(document.title);
    var shareLinks = {
      facebook: "https://www.facebook.com/sharer/sharer.php?u=" + pageUrl,
      whatsapp: "https://wa.me/?text=" + pageTitle + "%20" + pageUrl,
      linkedin: "https://www.linkedin.com/sharing/share-offsite/?url=" + pageUrl,
      email: "mailto:?subject=" + pageTitle + "&body=" + pageUrl
    };
    document.querySelectorAll("[data-share]").forEach(function (link) {
      var key = link.getAttribute("data-share");
      if (shareLinks[key]) link.setAttribute("href", shareLinks[key]);
    });
  }
  initShareButtons();

  /* ---------------- Header shadow on scroll ---------------- */
  var header = document.querySelector(".site-header");
  window.addEventListener("scroll", function () {
    if (window.scrollY > 8) header.style.boxShadow = "0 4px 20px rgba(69,40,95,0.08)";
    else header.style.boxShadow = "none";
  });

  /* ---------------- Init ---------------- */
  applyTranslations("nl");
})();
