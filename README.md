{% comment %}
Qurvii — The Wednesday Drop Countdown Timer (v3.1)
Auto-cycles through all 4 festival drops. No manual date updates needed.
Bar sits in normal position at page load, and becomes fixed at the top
only AFTER the visitor scrolls past its original position.
Uses position:fixed (via JS class) to survive overflow:hidden wrappers.
{% endcomment %}

<style>
  .wd-countdown-wrap {
    position: relative;
    z-index: 100;
  }

  .wd-countdown {
    background: {{ section.settings.bg_color }};
    padding: 10px 16px;
    text-align: center;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    position: relative;
    z-index: 100;
  }

  /* Added by JS only after the page is scrolled */
  .wd-countdown.is-fixed {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 999;
  }

  .wd-countdown[data-state="season-ended"] {
    display: none;
  }

  .wd-countdown__inner {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 16px;
    flex-wrap: wrap;
  }

  .wd-countdown__text {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1px;
  }

  .wd-countdown__heading {
    color: {{ section.settings.text_color }};
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 3px;
    text-transform: uppercase;
    margin: 0;
    line-height: 1.2;
  }

  .wd-countdown__sub {
    color: {{ section.settings.text_color }};
    opacity: 0.75;
    font-size: 11px;
    font-weight: 400;
    letter-spacing: 1px;
    text-transform: uppercase;
    margin: 0;
  }

  .wd-countdown__schedule {
    color: {{ section.settings.accent_color }};
    font-size: 9px;
    font-weight: 600;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    margin: 2px 0 0;
    opacity: 0.8;
  }

  .wd-countdown__drop-num {
    color: {{ section.settings.text_color }};
    opacity: 0.5;
    font-size: 9px;
    font-weight: 500;
    letter-spacing: 1px;
    text-transform: uppercase;
    margin: 1px 0 0;
  }

  .wd-countdown__image {
    display: block;
    object-fit: contain;
    height: {{ section.settings.clock_image_size }}px;
    width: auto;
  }

  .wd-countdown__clock {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .wd-countdown__unit {
    display: flex;
    flex-direction: column;
    align-items: center;
    min-width: 48px;
  }

  .wd-countdown__digits {
    color: {{ section.settings.accent_color }};
    font-size: 28px;
    font-weight: 800;
    line-height: 1;
    font-variant-numeric: tabular-nums;
    letter-spacing: 1px;
  }

  .wd-countdown__label {
    color: {{ section.settings.text_color }};
    opacity: 0.5;
    font-size: 9px;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    margin-top: 2px;
  }

  .wd-countdown__sep {
    color: {{ section.settings.accent_color }};
    font-size: 24px;
    font-weight: 300;
    opacity: 0.4;
    line-height: 1;
    padding-bottom: 14px;
  }

  .wd-countdown__cta {
    display: inline-block;
    background: {{ section.settings.accent_color }};
    color: {{ section.settings.bg_color }};
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 2px;
    text-transform: uppercase;
    text-decoration: none;
    padding: 8px 20px;
    border: none;
    cursor: pointer;
    transition: opacity 0.2s;
  }

  .wd-countdown__cta:hover {
    opacity: 0.85;
  }

  /* Live state — pulsing dot */
  .wd-countdown[data-state="live"] .wd-countdown__heading::before {
    content: '';
    display: inline-block;
    width: 8px;
    height: 8px;
    background: #e74c3c;
    border-radius: 50%;
    margin-right: 8px;
    vertical-align: middle;
    animation: wd-pulse 1.5s ease-in-out infinite;
  }

  @keyframes wd-pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.4; transform: scale(0.75); }
  }

  /* Mobile */
  @media (max-width: 749px) {
    .wd-countdown { padding: 8px 12px; }

    .wd-countdown__inner {
      flex-direction: column;
      gap: 6px;
    }

    .wd-countdown__image { height: 36px; }
    .wd-countdown__digits { font-size: 22px; }
    .wd-countdown__unit { min-width: 40px; }
    .wd-countdown__sep { font-size: 18px; padding-bottom: 12px; }
    .wd-countdown__heading { font-size: 11px; letter-spacing: 2px; }
    .wd-countdown__sub { font-size: 10px; }
    .wd-countdown__schedule { font-size: 8px; }
  }
</style>

<div class="wd-countdown-wrap" id="wd-wrap-{{ section.id }}">
  <div
    class="wd-countdown"
    id="wd-countdown-{{ section.id }}"
    data-state="presale"
    data-drops='[
      { "start": "{{ section.settings.drop_1_date }}T{{ section.settings.start_time }}:00+05:30", "end": "{{ section.settings.drop_1_end_date }}T{{ section.settings.end_time }}:00+05:30" },
      { "start": "{{ section.settings.drop_2_date }}T{{ section.settings.start_time }}:00+05:30", "end": "{{ section.settings.drop_2_end_date }}T{{ section.settings.end_time }}:00+05:30" },
      { "start": "{{ section.settings.drop_3_date }}T{{ section.settings.start_time }}:00+05:30", "end": "{{ section.settings.drop_3_end_date }}T{{ section.settings.end_time }}:00+05:30" },
      { "start": "{{ section.settings.drop_4_date }}T{{ section.settings.start_time }}:00+05:30", "end": "{{ section.settings.drop_4_end_date }}T{{ section.settings.end_time }}:00+05:30" }
    ]'
  >
    <div class="wd-countdown__inner">
      <div class="wd-countdown__text">
        <p class="wd-countdown__heading" id="wd-heading-{{ section.id }}">
          {{ section.settings.heading_presale }}
        </p>
        <p class="wd-countdown__sub" id="wd-sub-{{ section.id }}">
          {{ section.settings.subheading_presale }}
        </p>
        <p class="wd-countdown__schedule">
          {{ section.settings.schedule_line }}
        </p>
        <p class="wd-countdown__drop-num" id="wd-dropnum-{{ section.id }}"></p>
      </div>

      {% if section.settings.clock_image != blank %}
        <img
          class="wd-countdown__image"
          id="wd-image-{{ section.id }}"
          src="{{ section.settings.clock_image | image_url: width: 200 }}"
          alt="Countdown clock"
          loading="eager"
        >
      {% endif %}

      <div class="wd-countdown__clock" id="wd-clock-{{ section.id }}">
        <div class="wd-countdown__unit">
          <span class="wd-countdown__digits" id="wd-days-{{ section.id }}">00</span>
          <span class="wd-countdown__label">Days</span>
        </div>
        <span class="wd-countdown__sep">:</span>
        <div class="wd-countdown__unit">
          <span class="wd-countdown__digits" id="wd-hrs-{{ section.id }}">00</span>
          <span class="wd-countdown__label">Hours</span>
        </div>
        <span class="wd-countdown__sep">:</span>
        <div class="wd-countdown__unit">
          <span class="wd-countdown__digits" id="wd-mins-{{ section.id }}">00</span>
          <span class="wd-countdown__label">Mins</span>
        </div>
        <span class="wd-countdown__sep">:</span>
        <div class="wd-countdown__unit">
          <span class="wd-countdown__digits" id="wd-secs-{{ section.id }}">00</span>
          <span class="wd-countdown__label">Secs</span>
        </div>
      </div>

      {% if section.settings.cta_link != blank %}
        <a class="wd-countdown__cta" href="{{ section.settings.cta_link }}" id="wd-cta-{{ section.id }}">
          {{ section.settings.cta_text }}
        </a>
      {% endif %}
    </div>

  </div>
</div>

<script>
  (function() {
    var sid = '{{ section.id }}';
    var el = document.getElementById('wd-countdown-' + sid);
    var wrap = document.getElementById('wd-wrap-' + sid);
    if (!el || !wrap) return;

    var useFixed = {{ section.settings.fixed | json }};

    var heading = document.getElementById('wd-heading-' + sid);
    var sub = document.getElementById('wd-sub-' + sid);
    var dropNum = document.getElementById('wd-dropnum-' + sid);
    var clock = document.getElementById('wd-clock-' + sid);
    var days = document.getElementById('wd-days-' + sid);
    var hrs = document.getElementById('wd-hrs-' + sid);
    var mins = document.getElementById('wd-mins-' + sid);
    var secs = document.getElementById('wd-secs-' + sid);
    var cta = document.getElementById('wd-cta-' + sid);

    /* Parse the 4 drops from data attribute */
    var drops;
    try {
      drops = JSON.parse(el.dataset.drops);
    } catch (e) { return; }

    var totalDrops = drops.length;
    var currentState = '';
    var headingPresale = {{ section.settings.heading_presale | json }};
    var subPresale = {{ section.settings.subheading_presale | json }};
    var headingLive = {{ section.settings.heading_live | json }};
    var subLive = {{ section.settings.subheading_live | json }};

    /* ---------- Fix-on-scroll ---------- */
    var isFixed = false;

    function updateFixed() {
      if (!useFixed || currentState === 'season-ended') return;

      /* wrap keeps the bar's original place in the page */
      var shouldFix = wrap.getBoundingClientRect().top < 0;

      if (shouldFix) {
        /* reserve the space so the page doesn't jump */
        wrap.style.height = el.offsetHeight + 'px';
        if (!isFixed) {
          el.classList.add('is-fixed');
          isFixed = true;
        }
      } else if (isFixed) {
        el.classList.remove('is-fixed');
        wrap.style.height = '';
        isFixed = false;
      }
    }

    window.addEventListener('scroll', updateFixed, { passive: true });
    window.addEventListener('resize', updateFixed);
    window.addEventListener('load', updateFixed);

    /* ---------- Countdown ---------- */
    function pad(n) { return n < 10 ? '0' + n : '' + n; }

    function setDropLabel(idx) {
      if (dropNum) {
        dropNum.textContent = 'Drop ' + (idx + 1) + ' of ' + totalDrops;
      }
    }

    function setState(state) {
      if (state === currentState) return;
      currentState = state;
      el.dataset.state = state;

      if (state === 'season-ended') {
        el.classList.remove('is-fixed');
        isFixed = false;
        wrap.style.height = '';
        wrap.style.display = 'none';
      }
    }

    function countdown(diff) {
      var d = Math.floor(diff / 86400000);
      var h = Math.floor((diff % 86400000) / 3600000);
      var m = Math.floor((diff % 3600000) / 60000);
      var s = Math.floor((diff % 60000) / 1000);

      days.textContent = pad(d);
      hrs.textContent = pad(h);
      mins.textContent = pad(m);
      secs.textContent = pad(s);

      var dayUnit = days.parentElement;
      var daySep = dayUnit.nextElementSibling;
      if (d === 0) {
        dayUnit.style.display = 'none';
        if (daySep) daySep.style.display = 'none';
      } else {
        dayUnit.style.display = '';
        if (daySep) daySep.style.display = '';
      }
    }

    function tick() {
      var now = Date.now();

      /* Find the current or next drop */
      var activeDrop = -1;
      var activePhase = ''; /* 'presale' | 'live' */

      for (var i = 0; i < drops.length; i++) {
        var s0 = new Date(drops[i].start).getTime();
        var e0 = new Date(drops[i].end).getTime();

        if (now < s0) {
          activeDrop = i;
          activePhase = 'presale';
          break;
        } else if (now >= s0 && now < e0) {
          activeDrop = i;
          activePhase = 'live';
          break;
        }
        /* else: this drop has ended, check the next one */
      }

      if (activeDrop === -1) {
        /* All drops are over — season ended */
        setState('season-ended');
        return;
      }

      var drop = drops[activeDrop];
      var start = new Date(drop.start).getTime();
      var end = new Date(drop.end).getTime();

      setDropLabel(activeDrop);

      if (activePhase === 'presale') {
        setState('presale');
        heading.textContent = headingPresale;
        sub.textContent = subPresale;
        countdown(start - now);
      } else {
        setState('live');
        heading.textContent = headingLive;
        sub.textContent = subLive;
        countdown(end - now);
      }

      setTimeout(tick, 1000);
    }

    tick();
    updateFixed();
  })();
</script>

{% schema %}
{
"name": "Wednesday Drop Countdown",
"tag": "section",
"class": "countdown-timer-section",
"settings": [
{
"type": "header",
"content": "📅 Drop Schedule (all 4 weeks)"
},
{
"type": "text",
"id": "drop_1_date",
"label": "Drop 1 — Start date",
"default": "2026-10-14",
"info": "YYYY-MM-DD format"
},
{
"type": "text",
"id": "drop_1_end_date",
"label": "Drop 1 — End date",
"default": "2026-10-15",
"info": "Usually the next day (sale ends at midnight)"
},
{
"type": "text",
"id": "drop_2_date",
"label": "Drop 2 — Start date",
"default": "2026-10-21"
},
{
"type": "text",
"id": "drop_2_end_date",
"label": "Drop 2 — End date",
"default": "2026-10-22"
},
{
"type": "text",
"id": "drop_3_date",
"label": "Drop 3 — Start date",
"default": "2026-10-28"
},
{
"type": "text",
"id": "drop_3_end_date",
"label": "Drop 3 — End date",
"default": "2026-10-29"
},
{
"type": "text",
"id": "drop_4_date",
"label": "Drop 4 — Start date",
"default": "2026-11-04"
},
{
"type": "text",
"id": "drop_4_end_date",
"label": "Drop 4 — End date",
"default": "2026-11-05"
},
{
"type": "text",
"id": "start_time",
"label": "Sale start time (24hr)",
"default": "19:00",
"info": "19:00 = 7 PM IST"
},
{
"type": "text",
"id": "end_time",
"label": "Sale end time (24hr)",
"default": "00:00",
"info": "00:00 = midnight IST"
},
{
"type": "header",
"content": "📝 Messaging"
},
{
"type": "text",
"id": "heading_presale",
"label": "Pre-sale heading",
"default": "THE WEDNESDAY DROP"
},
{
"type": "text",
"id": "subheading_presale",
"label": "Pre-sale subheading",
"default": "Up to 75% Off · Next drop in"
},
{
"type": "text",
"id": "heading_live",
"label": "Live sale heading",
"default": "THE DROP IS LIVE"
},
{
"type": "text",
"id": "subheading_live",
"label": "Live sale subheading",
"default": "Up to 75% Off · Ends in"
},
{
"type": "text",
"id": "schedule_line",
"label": "Schedule line (always visible)",
"default": "Every Wednesday · 7 PM – Midnight · Oct 14 to Nov 4"
},
{
"type": "header",
"content": "🕒 Clock Image"
},
{
"type": "image_picker",
"id": "clock_image",
"label": "Clock image (PNG/SVG, transparent background best)"
},
{
"type": "range",
"id": "clock_image_size",
"label": "Image size (px)",
"min": 24,
"max": 100,
"step": 4,
"default": 48
},
{
"type": "header",
"content": "🔗 Call to Action"
},
{
"type": "url",
"id": "cta_link",
"label": "CTA link"
},
{
"type": "text",
"id": "cta_text",
"label": "CTA button text",
"default": "SHOP THE DROP"
},
{
"type": "header",
"content": "🎨 Appearance"
},
{
"type": "checkbox",
"id": "fixed",
"label": "Fix bar at top after scrolling",
"default": true
},
{
"type": "color",
"id": "bg_color",
"label": "Background",
"default": "#1A1A1A"
},
{
"type": "color",
"id": "accent_color",
"label": "Accent (countdown digits & schedule)",
"default": "#F2C744"
},
{
"type": "color",
"id": "text_color",
"label": "Text",
"default": "#FFFFFF"
}
],
"presets": [
{
"name": "Wednesday Drop Countdown"
}
]
}
{% endschema %}
