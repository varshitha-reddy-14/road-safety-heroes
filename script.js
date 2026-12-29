/* Road Safety Heroes — Pure Static Interactive Script
 * Zero frameworks, zero build tools, relative offline-friendly localStorage state.
 */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    mastered: "rsh_mastered_signs_v1",
    drillStats: "rsh_drill_stats_v1",
    quizBest: "rsh_quiz_best_v1",
    pledgeName: "rsh_pledge_name_v1",
    checklist: "rsh_checklist_v1"
  };

  function readStore(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeStore(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      /* Ignore storage quota or private mode restrictions */
    }
  }

  /* -----------------------------------------------------------------------
     Authentic Indian / IRC-Style Road Sign Inline SVG Library (12 Signs)
     ----------------------------------------------------------------------- */
  const SIGN_SVGS = {
    "R-01": `
      <svg viewBox="0 0 120 120" role="img" aria-label="Red octagonal Stop sign">
        <polygon points="36,8 84,8 112,36 112,84 84,112 36,112 8,84 8,36" fill="#bf2620" stroke="#161f1e" stroke-width="2.5"/>
        <polygon points="39,14 81,14 106,39 106,81 81,106 39,106 14,81 14,39" fill="none" stroke="#ffffff" stroke-width="4.5"/>
        <text x="60" y="70" text-anchor="middle" fill="#ffffff" font-size="27" font-weight="800" letter-spacing="1">STOP</text>
      </svg>`,
    "R-02": `
      <svg viewBox="0 0 120 120" role="img" aria-label="Inverted red-bordered Give Way triangle sign">
        <polygon points="10,18 110,18 60,106" fill="#bf2620" stroke="#161f1e" stroke-width="2.2" stroke-linejoin="round"/>
        <polygon points="24,26 96,26 60,90" fill="#ffffff" stroke="#bf2620" stroke-width="1"/>
      </svg>`,
    "R-03": `
      <svg viewBox="0 0 120 120" role="img" aria-label="Red circular No Entry sign">
        <circle cx="60" cy="60" r="52" fill="#bf2620" stroke="#161f1e" stroke-width="2.5"/>
        <circle cx="60" cy="60" r="46" fill="none" stroke="#ffffff" stroke-width="3.5"/>
        <rect x="26" y="49" width="68" height="22" rx="3" fill="#ffffff"/>
      </svg>`,
    "R-04": `
      <svg viewBox="0 0 120 120" role="img" aria-label="Red-bordered circular No Horn sign">
        <circle cx="60" cy="60" r="52" fill="#ffffff" stroke="#bf2620" stroke-width="11"/>
        <circle cx="60" cy="60" r="52" fill="none" stroke="#161f1e" stroke-width="2"/>
        <path d="M29 66c0-5 4-9 9-9h12c6 0 14-6 23-12v38c-9-6-17-12-23-12H38c-5 0-9-4-9-5z" fill="#161f1e"/>
        <path d="M79 52c4 4 4 12 0 16M86 46c7 7 7 21 0 28" fill="none" stroke="#161f1e" stroke-width="4" stroke-linecap="round"/>
        <line x1="25" y1="25" x2="95" y2="95" stroke="#bf2620" stroke-width="10" stroke-linecap="round"/>
      </svg>`,
    "C-01": `
      <svg viewBox="0 0 120 120" role="img" aria-label="Red warning triangle School Ahead sign">
        <polygon points="60,12 110,104 10,104" fill="#ffffff" stroke="#bf2620" stroke-width="10" stroke-linejoin="round"/>
        <polygon points="60,12 110,104 10,104" fill="none" stroke="#161f1e" stroke-width="1.8" stroke-linejoin="round"/>
        <circle cx="51" cy="57" r="6" fill="#161f1e"/>
        <path d="M44 65h14l2 14h-4l-1 14h-5l-1-11h-2l-1 11h-5l1-14h-2z" fill="#161f1e"/>
        <circle cx="71" cy="62" r="5" fill="#161f1e"/>
        <path d="M64 69h13l3 14h-4l-1 10h-4l-1-8h-2l-1 8h-4l-1-10h-2z" fill="#161f1e"/>
        <rect x="44" y="65" width="5" height="10" rx="1" fill="#161f1e"/>
      </svg>`,
    "C-02": `
      <svg viewBox="0 0 120 120" role="img" aria-label="Red warning triangle Pedestrian Crossing sign">
        <polygon points="60,12 110,104 10,104" fill="#ffffff" stroke="#bf2620" stroke-width="10" stroke-linejoin="round"/>
        <polygon points="60,12 110,104 10,104" fill="none" stroke="#161f1e" stroke-width="1.8" stroke-linejoin="round"/>
        <circle cx="62" cy="50" r="5.5" fill="#161f1e"/>
        <path d="M55 58h11l7 10-4 3-5-6-1 8 8 11-4 3-7-9-3 9h-5l3-13-4-7-5 5-3-3z" fill="#161f1e"/>
        <rect x="31" y="90" width="9" height="4" fill="#161f1e"/>
        <rect x="45" y="90" width="9" height="4" fill="#161f1e"/>
        <rect x="59" y="90" width="9" height="4" fill="#161f1e"/>
        <rect x="73" y="90" width="9" height="4" fill="#161f1e"/>
      </svg>`,
    "C-03": `
      <svg viewBox="0 0 120 120" role="img" aria-label="Red warning triangle Speed Breaker Ahead sign">
        <polygon points="60,12 110,104 10,104" fill="#ffffff" stroke="#bf2620" stroke-width="10" stroke-linejoin="round"/>
        <polygon points="60,12 110,104 10,104" fill="none" stroke="#161f1e" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M27 89h12c4-14 11-22 21-22s17 8 21 22h12v5H27z" fill="#161f1e"/>
      </svg>`,
    "C-04": `
      <svg viewBox="0 0 120 120" role="img" aria-label="Red warning triangle Right Curve Ahead sign">
        <polygon points="60,12 110,104 10,104" fill="#ffffff" stroke="#bf2620" stroke-width="10" stroke-linejoin="round"/>
        <polygon points="60,12 110,104 10,104" fill="none" stroke="#161f1e" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M47 93V74c0-11 7-18 18-18h8" fill="none" stroke="#161f1e" stroke-width="8" stroke-linecap="square"/>
        <polygon points="86,56 71,44 71,68" fill="#161f1e"/>
      </svg>`,
    "M-01": `
      <svg viewBox="0 0 120 120" role="img" aria-label="Blue circular Compulsory Keep Left sign">
        <circle cx="60" cy="60" r="52" fill="#0b4f9c" stroke="#161f1e" stroke-width="2.2"/>
        <circle cx="60" cy="60" r="46" fill="none" stroke="#ffffff" stroke-width="3.5"/>
        <line x1="78" y1="38" x2="46" y2="70" stroke="#ffffff" stroke-width="10" stroke-linecap="round"/>
        <polygon points="34,82 38,57 59,78" fill="#ffffff"/>
      </svg>`,
    "M-02": `
      <svg viewBox="0 0 120 120" role="img" aria-label="Blue circular Compulsory Cycle Track sign">
        <circle cx="60" cy="60" r="52" fill="#0b4f9c" stroke="#161f1e" stroke-width="2.2"/>
        <circle cx="60" cy="60" r="46" fill="none" stroke="#ffffff" stroke-width="3.5"/>
        <circle cx="38" cy="74" r="14" fill="none" stroke="#ffffff" stroke-width="5"/>
        <circle cx="82" cy="74" r="14" fill="none" stroke="#ffffff" stroke-width="5"/>
        <path d="M38 74l14-24h20l10 24M52 50l8 24h22M46 46h12M69 44h10l-4 10" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
    "I-01": `
      <svg viewBox="0 0 120 120" role="img" aria-label="Blue square Informatory Pedestrian Crossing sign">
        <rect x="10" y="10" width="100" height="100" rx="8" fill="#0b4f9c" stroke="#161f1e" stroke-width="2.2"/>
        <rect x="16" y="16" width="88" height="88" rx="4" fill="none" stroke="#ffffff" stroke-width="3"/>
        <polygon points="60,26 92,86 28,86" fill="#ffffff"/>
        <circle cx="61" cy="52" r="4.5" fill="#161f1e"/>
        <path d="M55 58h9l6 8-3 2-4-5-1 7 6 8-3 2-6-7-2 7h-4l2-10-3-5-4 4-2-2z" fill="#161f1e"/>
        <rect x="37" y="80" width="8" height="3.5" fill="#161f1e"/>
        <rect x="49" y="80" width="8" height="3.5" fill="#161f1e"/>
        <rect x="61" y="80" width="8" height="3.5" fill="#161f1e"/>
        <rect x="73" y="80" width="8" height="3.5" fill="#161f1e"/>
      </svg>`,
    "I-02": `
      <svg viewBox="0 0 120 120" role="img" aria-label="Blue square Informatory Hospital Ahead sign">
        <rect x="10" y="10" width="100" height="100" rx="8" fill="#0b4f9c" stroke="#161f1e" stroke-width="2.2"/>
        <rect x="16" y="16" width="88" height="88" rx="4" fill="none" stroke="#ffffff" stroke-width="3"/>
        <rect x="52" y="27" width="16" height="34" fill="#e1413a"/>
        <rect x="43" y="36" width="34" height="16" fill="#e1413a"/>
        <path d="M27 72v24M93 80v16M27 86h66M34 80h18v6H34z" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="square"/>
        <circle cx="39" cy="74" r="5" fill="#ffffff"/>
      </svg>`
  };

  /* -----------------------------------------------------------------------
     Road Sign Data Deck (12 Authentic Signs, 3 Categories)
     ----------------------------------------------------------------------- */
  const ROAD_SIGNS = [
    {
      code: "R-01",
      name: "Stop",
      category: "regulatory",
      categoryLabel: "Regulatory",
      shape: "Octagon",
      rule: "Bring your vehicle or bicycle to a complete halt behind the stop line. Proceed only when the road is completely clear.",
      example: "Placed at busy junctions and school exit gates where cross-traffic has priority."
    },
    {
      code: "R-02",
      name: "Give Way",
      category: "regulatory",
      categoryLabel: "Regulatory",
      shape: "Inverted Triangle",
      rule: "Slow down and yield to traffic already moving on the main road before merging or turning.",
      example: "Common where a side lane around Kundapally joins a wider avenue or roundabout."
    },
    {
      code: "R-03",
      name: "No Entry",
      category: "regulatory",
      categoryLabel: "Regulatory",
      shape: "Red Circle",
      rule: "Do not enter this road or lane in the direction you are facing — traffic moves the other way.",
      example: "Marks one-way pickup lanes during school drop-off hours so cars do not meet head-on."
    },
    {
      code: "R-04",
      name: "No Horn",
      category: "regulatory",
      categoryLabel: "Regulatory",
      shape: "Red-Border Circle",
      rule: "Silence zone ahead. Do not blow your horn unnecessarily to keep the area calm and safe.",
      example: "Always enforced beside schools, hospitals, and libraries."
    },
    {
      code: "C-01",
      name: "School Ahead",
      category: "cautionary",
      categoryLabel: "Cautionary",
      shape: "Triangle",
      rule: "Reduce speed immediately and watch closely for children stepping off the pavement or crossing in groups.",
      example: "Posted 50–100 metres before school gates, bus bays, and playground entrances."
    },
    {
      code: "C-02",
      name: "Pedestrian Crossing",
      category: "cautionary",
      categoryLabel: "Cautionary",
      shape: "Triangle",
      rule: "Warning that a zebra crossing is coming up. Slow down and prepare to stop for walkers.",
      example: "Gives drivers time to brake smoothly before reaching white striped crossings."
    },
    {
      code: "C-03",
      name: "Speed Breaker Ahead",
      category: "cautionary",
      categoryLabel: "Cautionary",
      shape: "Triangle",
      rule: "A raised hump lies ahead on the road. Slow down well before reaching it so passengers and cyclists stay steady.",
      example: "Installed near school entrances and residential streets to calm fast traffic."
    },
    {
      code: "C-04",
      name: "Right Curve Ahead",
      category: "cautionary",
      categoryLabel: "Cautionary",
      shape: "Triangle",
      rule: "The road bends sharply to the right. Ease off speed, stay firmly in your left lane, and never overtake on a blind bend.",
      example: "Helps riders anticipate hidden oncoming vehicles on tree-lined turns."
    },
    {
      code: "M-01",
      name: "Compulsory Keep Left",
      category: "mandatory",
      categoryLabel: "Mandatory & Info",
      shape: "Blue Circle",
      rule: "You must pass on the left side of the island, bollard, or divider ahead.",
      example: "Guides cars and cyclists smoothly around refuge islands on wide junctions."
    },
    {
      code: "M-02",
      name: "Compulsory Cycle Track",
      category: "mandatory",
      categoryLabel: "Mandatory & Info",
      shape: "Blue Circle",
      rule: "Cyclists must use the marked track, keeping them separated from faster motor traffic.",
      example: "Ride single file inside the track, use a bell politely, and keep both hands near brakes."
    },
    {
      code: "I-01",
      name: "Pedestrian Crossing",
      category: "mandatory",
      categoryLabel: "Mandatory & Info",
      shape: "Blue Square",
      rule: "Marks the exact spot where a zebra crossing is located. Always cross here instead of weaving between parked cars.",
      example: "Look right, left, and right again before stepping onto the white stripes."
    },
    {
      code: "I-02",
      name: "Hospital Ahead",
      category: "mandatory",
      categoryLabel: "Mandatory & Info",
      shape: "Blue Square",
      rule: "A hospital or medical centre is nearby. Drive slowly, stay quiet, and yield immediately to ambulances.",
      example: "Helps families locate urgent medical care quickly along unfamiliar routes."
    }
  ];

  /* -----------------------------------------------------------------------
     Shared Header Navigation (Mobile Toggle)
     ----------------------------------------------------------------------- */
  function initNav() {
    const toggle = document.querySelector("[data-menu-toggle]");
    const nav = document.querySelector("[data-site-nav]");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* -----------------------------------------------------------------------
     Sign-Flip Card HTML Factory (Shared by Home Preview & Signs Page)
     ----------------------------------------------------------------------- */
  function createSignCardHTML(sign, options) {
    const isMastered = options.masteredSet.has(sign.code);
    const recallHidden = Boolean(options.recallMode);
    const flippedClass = options.isFlipped ? " is-flipped" : "";
    const masteredClass = isMastered ? " is-mastered" : "";

    return `
      <div class="flip-card${flippedClass}${masteredClass}" tabindex="0" role="button" aria-pressed="${Boolean(options.isFlipped)}" aria-label="${sign.name} sign card. Press Enter or click to flip." data-sign-code="${sign.code}">
        <div class="flip-card-inner">
          <div class="flip-face flip-face--front">
            <div class="flip-top">
              <span class="tabular">${sign.code}</span>
              <span>${sign.categoryLabel} · ${sign.shape}</span>
            </div>
            <div class="sign-mount">${SIGN_SVGS[sign.code]}</div>
            <div>
              <h3 class="flip-title">${recallHidden ? "Name this sign" : sign.name}</h3>
              <p class="flip-prompt">
                <span>${recallHidden ? "Flip to reveal rule" : "Click to flip for rule"}</span>
                ${isMastered ? '<span class="mastered-note">✓ Mastered</span>' : '<span>Flip →</span>'}
              </p>
            </div>
          </div>
          <div class="flip-face flip-face--back">
            <div>
              <div class="flip-top">
                <span class="tabular">${sign.code}</span>
                <span>${sign.categoryLabel}</span>
              </div>
              <h3 class="flip-back-title">${sign.name}</h3>
              <p class="flip-back-rule">${sign.rule}</p>
              <p class="flip-back-example">${sign.example}</p>
            </div>
            <div class="flip-back-actions">
              <button type="button" class="master-btn" data-master-toggle="${sign.code}" aria-pressed="${isMastered}">
                ${isMastered ? "✓ Mastered" : "Mark mastered"}
              </button>
              <span style="font-size:0.8rem;color:#b7c4c1;">Tap to flip back</span>
            </div>
          </div>
        </div>
      </div>`;
  }

  function bindFlipCards(container, masteredSet, onMasterChange) {
    container.addEventListener("click", (event) => {
      const masterBtn = event.target.closest("[data-master-toggle]");
      if (masterBtn) {
        event.stopPropagation();
        const code = masterBtn.getAttribute("data-master-toggle");
        if (masteredSet.has(code)) {
          masteredSet.delete(code);
        } else {
          masteredSet.add(code);
        }
        writeStore(STORAGE_KEYS.mastered, Array.from(masteredSet));
        if (onMasterChange) onMasterChange(code, masterBtn);
        return;
      }

      const card = event.target.closest(".flip-card");
      if (!card) return;
      toggleFlip(card);
    });

    container.addEventListener("keydown", (event) => {
      const card = event.target.closest(".flip-card");
      if (!card) return;
      if (event.target.closest("[data-master-toggle]")) return;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleFlip(card);
      }
    });
  }

  function toggleFlip(card) {
    const flipped = card.classList.toggle("is-flipped");
    card.setAttribute("aria-pressed", String(flipped));
  }

  /* -----------------------------------------------------------------------
     Home Page: Featured 3 Sign-Flip Preview
     ----------------------------------------------------------------------- */
  function initHomeSignPreview() {
    const grid = document.querySelector("[data-home-sign-preview]");
    if (!grid) return;

    const masteredSet = new Set(readStore(STORAGE_KEYS.mastered, []));
    const previewSigns = ROAD_SIGNS.filter((s) => ["R-01", "C-01", "M-02"].includes(s.code));

    function render() {
      grid.innerHTML = previewSigns
        .map((s) => createSignCardHTML(s, { masteredSet, recallMode: false, isFlipped: false }))
        .join("");
    }

    render();
    bindFlipCards(grid, masteredSet, (code, btn) => {
      const card = btn.closest(".flip-card");
      const nowMastered = masteredSet.has(code);
      btn.setAttribute("aria-pressed", String(nowMastered));
      btn.textContent = nowMastered ? "✓ Mastered" : "Mark mastered";
      if (card) {
        card.classList.toggle("is-mastered", nowMastered);
        const promptEnd = card.querySelector(".flip-prompt span:last-child");
        if (promptEnd) {
          promptEnd.className = nowMastered ? "mastered-note" : "";
          promptEnd.textContent = nowMastered ? "✓ Mastered" : "Flip →";
        }
      }
    });
  }

  /* -----------------------------------------------------------------------
     Home Page: Interactive Crossing Safety Drill (3 Real Scenarios)
     ----------------------------------------------------------------------- */
  function initSafetyDrill() {
    const root = document.querySelector("[data-drill-root]");
    if (!root) return;

    const SCENARIOS = [
      {
        id: "school",
        label: "School Gate Zebra",
        subtitle: "Morning bell · Signalized crossing · Left-hand traffic",
        steps: [
          {
            key: "wait",
            signal: "red",
            signalText: "RED · STOP",
            carPos: "translateX(0px)",
            pedPos: "translateY(0px)",
            eyeLabel: "",
            prompt: "You reach the school gate zebra crossing. What is Step 1?",
            hint: "Cars are still moving in both lanes. Keep both feet safely behind the yellow kerb.",
            correct: "stop",
            wrongMsg: "Wait behind the kerb first! Never step out while vehicles are rolling toward the stripes.",
            okMsg: "✓ Good start. Both feet are steady behind the kerb with a full view of the road."
          },
          {
            key: "signal",
            signal: "amber",
            signalText: "AMBER · WAIT",
            carPos: "translateX(145px)",
            pedPos: "translateY(0px)",
            eyeLabel: "",
            prompt: "The traffic signal turns amber. Vehicles are slowing down.",
            hint: "Amber means prepare to stop — do not rush across yet.",
            correct: "wait",
            wrongMsg: "Not yet. Amber means wait calmly until the signal clearly turns green for pedestrians.",
            okMsg: "✓ Smart patience. You waited for the traffic to stop smoothly behind the white line."
          },
          {
            key: "right1",
            signal: "green",
            signalText: "GREEN · CHECK",
            carPos: "translateX(210px)",
            pedPos: "translateY(0px)",
            eyeLabel: "RIGHT",
            prompt: "In India, traffic keeps left. Which side do you check FIRST?",
            hint: "Check the closest lane coming toward you from your right.",
            correct: "right",
            wrongMsg: "Because traffic keeps left in India, the nearest moving lane approaches from your RIGHT.",
            okMsg: "✓ Correct. The lane closest to you on the right is stopped and clear."
          },
          {
            key: "left",
            signal: "green",
            signalText: "GREEN · CHECK",
            carPos: "translateX(210px)",
            pedPos: "translateY(0px)",
            eyeLabel: "LEFT",
            prompt: "Now check the far lane coming from the opposite direction.",
            hint: "Even when one lane stops, a scooter or car in the far lane may still approach.",
            correct: "left",
            wrongMsg: "Check your LEFT next so you verify both halves of the road before stepping off.",
            okMsg: "✓ Great awareness. The far lane on your left is clear too."
          },
          {
            key: "right2",
            signal: "green",
            signalText: "GREEN · CHECK",
            carPos: "translateX(210px)",
            pedPos: "translateY(0px)",
            eyeLabel: "RIGHT",
            prompt: "One final check before your first step onto the zebra stripes.",
            hint: "A vehicle can appear in seconds — look right once more.",
            correct: "right",
            wrongMsg: "Always do one last glance to the RIGHT before stepping into the first lane.",
            okMsg: "✓ All clear. Both lanes are stopped and drivers have seen you."
          },
          {
            key: "cross",
            signal: "green",
            signalText: "GREEN · CROSS",
            carPos: "translateX(210px)",
            pedPos: "translateY(-216px)",
            eyeLabel: "",
            prompt: "Everything is clear and the signal is green. Finish crossing!",
            hint: "Walk briskly straight across the zebra stripes — never run or look down at a phone.",
            correct: "cross",
            wrongMsg: "Both checks are done and traffic is stopped — you are clear to walk briskly across now.",
            okMsg: "✓ Drill complete! You crossed safely following the full Stop–Wait–Right–Left–Right–Cross routine."
          }
        ]
      },
      {
        id: "unmarked",
        label: "Unmarked Turn Lane",
        subtitle: "No signal · Quiet side lane · Parked van near kerb",
        steps: [
          {
            key: "wait",
            signal: "amber",
            signalText: "NO SIGNAL",
            carPos: "translateX(60px)",
            pedPos: "translateY(0px)",
            eyeLabel: "",
            prompt: "There is no traffic light here. First, position yourself safely.",
            hint: "Step away from parked vehicles so oncoming drivers can clearly see your face.",
            correct: "stop",
            wrongMsg: "Stop at a clear sightline on the kerb first so you are not hidden behind a parked vehicle.",
            okMsg: "✓ Well placed. Drivers can clearly spot you at the kerb."
          },
          {
            key: "signal",
            signal: "amber",
            signalText: "WAIT FOR GAP",
            carPos: "translateX(190px)",
            pedPos: "translateY(0px)",
            eyeLabel: "",
            prompt: "A scooter is turning around the corner without an indicator.",
            hint: "Never assume a turning rider will stop automatically — let it pass completely.",
            correct: "wait",
            wrongMsg: "Hold on! On unmarked roads, wait until turning vehicles have fully passed.",
            okMsg: "✓ Good call. Letting the turning vehicle pass keeps you completely clear."
          },
          {
            key: "right1",
            signal: "green",
            signalText: "CHECK RIGHT",
            carPos: "translateX(210px)",
            pedPos: "translateY(0px)",
            eyeLabel: "RIGHT",
            prompt: "Now scan the nearer lane approaching from your right.",
            hint: "Keep listening for horns or engine noise as you look.",
            correct: "right",
            wrongMsg: "Start your sight check on the RIGHT — that is where the nearest traffic enters.",
            okMsg: "✓ Right lane is open and quiet."
          },
          {
            key: "left",
            signal: "green",
            signalText: "CHECK LEFT",
            carPos: "translateX(210px)",
            pedPos: "translateY(0px)",
            eyeLabel: "LEFT",
            prompt: "Scan down the lane on your left for approaching cyclists or cars.",
            hint: "Make sure you have plenty of time to walk across without hurrying.",
            correct: "left",
            wrongMsg: "Now check LEFT to be certain no fast cyclist or car is approaching the far lane.",
            okMsg: "✓ Left lane is clear too."
          },
          {
            key: "right2",
            signal: "green",
            signalText: "RE-CHECK RIGHT",
            carPos: "translateX(210px)",
            pedPos: "translateY(0px)",
            eyeLabel: "RIGHT",
            prompt: "Do a final glance right before stepping off the pavement.",
            hint: "A quick double-check catches sudden vehicles emerging from a driveway.",
            correct: "right",
            wrongMsg: "Check RIGHT one last time right before you step down.",
            okMsg: "✓ Double-check complete. Safe gap confirmed."
          },
          {
            key: "cross",
            signal: "green",
            signalText: "CLEAR · CROSS",
            carPos: "translateX(210px)",
            pedPos: "translateY(-216px)",
            eyeLabel: "",
            prompt: "Take the straightest path directly across to the opposite kerb.",
            hint: "Stay alert while walking; avoid cutting diagonally across the road.",
            correct: "cross",
            wrongMsg: "You have a full clear gap — walk straight across safely.",
            okMsg: "✓ Drill complete! You handled an unmarked turn lane safely without guessing."
          }
        ]
      },
      {
        id: "rain",
        label: "Rainy Dusk Visibility",
        subtitle: "Wet tarmac · Umbrella glare · Longer braking distance",
        steps: [
          {
            key: "wait",
            signal: "red",
            signalText: "WET · STOP",
            carPos: "translateX(20px)",
            pedPos: "translateY(0px)",
            eyeLabel: "",
            prompt: "It is drizzling at dusk. What must you do first at the kerb?",
            hint: "Raise your umbrella slightly so it does not block your eyes, and stop back from splash puddles.",
            correct: "stop",
            wrongMsg: "Stop firmly back from the wet kerb first — cars take much longer to brake on wet roads.",
            okMsg: "✓ Smart move. Staying back keeps you clear of splashes and sliding tyres."
          },
          {
            key: "signal",
            signal: "amber",
            signalText: "WAIT · BRAKING",
            carPos: "translateX(155px)",
            pedPos: "translateY(0px)",
            eyeLabel: "",
            prompt: "Headlights glow closer through the rain. Wait for tyres to stop fully.",
            hint: "Make brief eye contact with the driver if you can see them before trusting a slowdown.",
            correct: "wait",
            wrongMsg: "Wait until headlights actually come to a stop — wet asphalt increases stopping distance.",
            okMsg: "✓ Well judged. The driver has fully braked before the zebra line."
          },
          {
            key: "right1",
            signal: "green",
            signalText: "LOOK RIGHT",
            carPos: "translateX(210px)",
            pedPos: "translateY(0px)",
            eyeLabel: "RIGHT",
            prompt: "Lift your umbrella edge clear and inspect the right lane.",
            hint: "Check beyond the nearest car in case a motorbike filters past.",
            correct: "right",
            wrongMsg: "Look RIGHT first with a clear line of sight past your umbrella.",
            okMsg: "✓ Right lane is clear and stopped."
          },
          {
            key: "left",
            signal: "green",
            signalText: "LOOK LEFT",
            carPos: "translateX(210px)",
            pedPos: "translateY(0px)",
            eyeLabel: "LEFT",
            prompt: "Inspect the opposite lane approaching from your left.",
            hint: "Watch carefully for dark unlit bicycles or scooters in dusk light.",
            correct: "left",
            wrongMsg: "Look LEFT carefully so you spot low-visibility riders in the far lane.",
            okMsg: "✓ Left lane is clear and visible."
          },
          {
            key: "right2",
            signal: "green",
            signalText: "LOOK RIGHT",
            carPos: "translateX(210px)",
            pedPos: "translateY(0px)",
            eyeLabel: "RIGHT",
            prompt: "Confirm the right lane one final time before stepping down.",
            hint: "Never assume rain means nobody is behind the stopped car.",
            correct: "right",
            wrongMsg: "Take one more quick look RIGHT before stepping into the first lane.",
            okMsg: "✓ Final check complete. Clear road ahead."
          },
          {
            key: "cross",
            signal: "green",
            signalText: "WALK STEADY",
            carPos: "translateX(210px)",
            pedPos: "translateY(-216px)",
            eyeLabel: "",
            prompt: "Walk steadily across the white stripes — do not run on wet paint.",
            hint: "Painted zebra lines can be slippery in rain, so take firm, brisk steps.",
            correct: "cross",
            wrongMsg: "Everything is clear — cross steadily without running on the wet paint.",
            okMsg: "✓ Drill complete! Steady walking and patient stopping keep you safe in rainy dusk."
          }
        ]
      }
    ];

    let stats = readStore(STORAGE_KEYS.drillStats, { completed: [], streak: 0 });
    let activeScenario = SCENARIOS[0];
    let stepIndex = 0;
    let mistakes = 0;
    let drillComplete = false;

    const scenarioBtns = root.querySelectorAll("[data-scenario]");
    const stepEls = root.querySelectorAll("[data-route-step]");
    const signalReadout = root.querySelector("[data-signal-readout]");
    const stageSubtitle = root.querySelector("[data-stage-subtitle]");
    const carTop = root.querySelector("[data-drill-car-top]");
    const carBottom = root.querySelector("[data-drill-car-bottom]");
    const ped = root.querySelector("[data-drill-ped]");
    const eyeBadge = root.querySelector("[data-drill-eye]");
    const eyeText = root.querySelector("[data-drill-eye-text]");
    const lightRed = root.querySelector("[data-light-red]");
    const lightAmber = root.querySelector("[data-light-amber]");
    const lightGreen = root.querySelector("[data-light-green]");
    const stepLabel = root.querySelector("[data-drill-step-label]");
    const promptEl = root.querySelector("[data-drill-prompt]");
    const hintEl = root.querySelector("[data-drill-hint]");
    const feedbackEl = root.querySelector("[data-drill-feedback]");
    const actionBtns = root.querySelectorAll("[data-drill-action]");
    const resetBtn = root.querySelector("[data-drill-reset]");
    const statsEl = root.querySelector("[data-drill-stats]");

    function renderStats() {
      if (!statsEl) return;
      statsEl.textContent = `Drills passed: ${stats.completed.length} / ${SCENARIOS.length} · Clean streak: ${stats.streak}`;
    }

    function updateLights(state) {
      lightRed.setAttribute("fill", state === "red" ? "#e53935" : "#442828");
      lightAmber.setAttribute("fill", state === "amber" ? "#f2b418" : "#463918");
      lightGreen.setAttribute("fill", state === "green" ? "#16b374" : "#1a3b2e");
    }

    function renderStep() {
      const s = activeScenario.steps[Math.min(stepIndex, activeScenario.steps.length - 1)];
      stageSubtitle.textContent = activeScenario.subtitle;
      signalReadout.setAttribute("data-state", s.signal);
      signalReadout.textContent = s.signalText;
      updateLights(s.signal);

      carTop.style.transform = drillComplete ? "translateX(210px)" : s.carPos;
      carBottom.style.transform = drillComplete ? "translateX(-150px)" : (stepIndex <= 1 ? "translateX(0px)" : "translateX(-150px)");
      ped.style.transform = drillComplete ? "translateY(-216px)" : s.pedPos;

      if (s.eyeLabel && !drillComplete) {
        eyeBadge.style.opacity = "1";
        eyeText.textContent = s.eyeLabel === "RIGHT" ? "LOOKING → RIGHT" : "LOOKING ← LEFT";
      } else {
        eyeBadge.style.opacity = "0";
      }

      stepEls.forEach((el, idx) => {
        el.classList.remove("is-current", "is-done");
        if (drillComplete || idx < stepIndex) {
          el.classList.add("is-done");
        } else if (idx === stepIndex) {
          el.classList.add("is-current");
        }
      });

      if (drillComplete) {
        stepLabel.textContent = `${activeScenario.label} · Complete`;
        promptEl.textContent = "Opposite kerb reached safely.";
        hintEl.textContent = mistakes === 0
          ? "Zero missteps on this run. Try another street condition above."
          : `Completed with ${mistakes} ${mistakes === 1 ? "retry" : "retries"}. Reset to aim for a clean run.`;
        actionBtns.forEach((btn) => { btn.disabled = true; });
      } else {
        stepLabel.textContent = `${activeScenario.label} · Step ${stepIndex + 1} of ${activeScenario.steps.length}`;
        promptEl.textContent = s.prompt;
        hintEl.textContent = s.hint;
        actionBtns.forEach((btn) => { btn.disabled = false; });
      }

      renderStats();
    }

    function setScenario(id) {
      const next = SCENARIOS.find((item) => item.id === id) || SCENARIOS[0];
      activeScenario = next;
      stepIndex = 0;
      mistakes = 0;
      drillComplete = false;
      scenarioBtns.forEach((b) => {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-scenario") === id));
      });
      feedbackEl.setAttribute("data-tone", "idle");
      feedbackEl.textContent = "Choose the safest next action to guide the student across the road.";
      renderStep();
    }

    scenarioBtns.forEach((btn) => {
      btn.addEventListener("click", () => setScenario(btn.getAttribute("data-scenario")));
    });

    actionBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (drillComplete) return;
        const choice = btn.getAttribute("data-drill-action");
        const step = activeScenario.steps[stepIndex];

        if (choice === step.correct) {
          if (stepIndex === activeScenario.steps.length - 1) {
            drillComplete = true;
            if (!stats.completed.includes(activeScenario.id)) {
              stats.completed.push(activeScenario.id);
            }
            stats.streak = mistakes === 0 ? stats.streak + 1 : 0;
            writeStore(STORAGE_KEYS.drillStats, stats);
            feedbackEl.setAttribute("data-tone", "done");
            feedbackEl.textContent = step.okMsg;
          } else {
            stepIndex += 1;
            feedbackEl.setAttribute("data-tone", "ok");
            feedbackEl.textContent = step.okMsg;
          }
          renderStep();
        } else {
          mistakes += 1;
          feedbackEl.setAttribute("data-tone", "warn");
          feedbackEl.textContent = `✕ ${step.wrongMsg}`;
        }
      });
    });

    resetBtn.addEventListener("click", () => {
      setScenario(activeScenario.id);
    });

    renderStep();
  }

  /* -----------------------------------------------------------------------
     Home Page: Local Road Safety Hero Pledge
     ----------------------------------------------------------------------- */
  function initPledge() {
    const form = document.querySelector("[data-pledge-form]");
    if (!form) return;

    const input = form.querySelector("input[name='heroName']");
    const status = form.querySelector("[data-pledge-status]");
    const saved = readStore(STORAGE_KEYS.pledgeName, "");

    if (saved) {
      input.value = saved;
      status.textContent = `Pledge saved on this device for ${saved}.`;
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = input.value.trim();
      if (!name) {
        status.textContent = "Please enter your name to sign the pledge.";
        input.focus();
        return;
      }
      writeStore(STORAGE_KEYS.pledgeName, name);
      status.textContent = `✓ Thank you, ${name}. Your pledge is saved on this device.`;
    });
  }

  /* -----------------------------------------------------------------------
     Signs Page: Full 12-Card Flip Deck + Filters + Focus Flashcard Mode
     ----------------------------------------------------------------------- */
  function initSignsPage() {
    const grid = document.querySelector("[data-signs-grid]");
    if (!grid) return;

    const focusWrap = document.querySelector("[data-focus-wrap]");
    const focusMount = document.querySelector("[data-focus-mount]");
    const focusPos = document.querySelector("[data-focus-pos]");
    const emptyEl = document.querySelector("[data-signs-empty]");
    const countLabel = document.querySelector("[data-signs-count]");
    const masteredStat = document.querySelector("[data-stat-mastered]");
    const searchInput = document.querySelector("[data-sign-search]");
    const recallToggle = document.querySelector("[data-recall-toggle]");
    const filterBtns = document.querySelectorAll("[data-sign-filter]");
    const viewBtns = document.querySelectorAll("[data-sign-view]");
    const flipAllBtn = document.querySelector("[data-flip-all]");
    const resetFlipsBtn = document.querySelector("[data-reset-flips]");
    const shuffleBtn = document.querySelector("[data-shuffle-signs]");
    const resetMasterBtn = document.querySelector("[data-reset-mastered]");
    const prevBtn = document.querySelector("[data-focus-prev]");
    const nextBtn = document.querySelector("[data-focus-next]");

    const masteredSet = new Set(readStore(STORAGE_KEYS.mastered, []));
    let orderedSigns = ROAD_SIGNS.slice();
    let activeFilter = "all";
    let query = "";
    let recallMode = false;
    let viewMode = "grid";
    let focusIndex = 0;

    function getFiltered() {
      return orderedSigns.filter((sign) => {
        const matchCat = activeFilter === "all" || sign.category === activeFilter;
        if (!matchCat) return false;
        if (!query) return true;
        const hay = `${sign.name} ${sign.code} ${sign.rule} ${sign.shape} ${sign.categoryLabel}`.toLowerCase();
        return hay.includes(query);
      });
    }

    function updateMasteredStat() {
      if (masteredStat) {
        masteredStat.textContent = `${masteredSet.size} / ${ROAD_SIGNS.length}`;
      }
    }

    function render() {
      const list = getFiltered();
      updateMasteredStat();
      countLabel.textContent = `Showing ${list.length} of ${ROAD_SIGNS.length} road signs`;

      if (list.length === 0) {
        grid.innerHTML = "";
        grid.hidden = true;
        focusWrap.hidden = true;
        emptyEl.hidden = false;
        return;
      }

      emptyEl.hidden = true;

      if (viewMode === "focus") {
        grid.hidden = true;
        focusWrap.hidden = false;
        if (focusIndex >= list.length) focusIndex = 0;
        const current = list[focusIndex];
        focusMount.innerHTML = createSignCardHTML(current, {
          masteredSet,
          recallMode,
          isFlipped: false
        });
        focusPos.textContent = `Card ${focusIndex + 1} of ${list.length}`;
      } else {
        focusWrap.hidden = true;
        grid.hidden = false;
        grid.innerHTML = list
          .map((sign) => createSignCardHTML(sign, { masteredSet, recallMode, isFlipped: false }))
          .join("");
      }
    }

    function syncMasterUI(code, btn) {
      updateMasteredStat();
      const nowMastered = masteredSet.has(code);
      btn.setAttribute("aria-pressed", String(nowMastered));
      btn.textContent = nowMastered ? "✓ Mastered" : "Mark mastered";
      const card = btn.closest(".flip-card");
      if (card) {
        card.classList.toggle("is-mastered", nowMastered);
        const promptEnd = card.querySelector(".flip-prompt span:last-child");
        if (promptEnd) {
          promptEnd.className = nowMastered ? "mastered-note" : "";
          promptEnd.textContent = nowMastered ? "✓ Mastered" : "Flip →";
        }
      }
    }

    bindFlipCards(grid, masteredSet, syncMasterUI);
    bindFlipCards(focusMount, masteredSet, syncMasterUI);

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.getAttribute("data-sign-filter");
        focusIndex = 0;
        filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        render();
      });
    });

    viewBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        viewMode = btn.getAttribute("data-sign-view");
        viewBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        render();
      });
    });

    searchInput.addEventListener("input", () => {
      query = searchInput.value.trim().toLowerCase();
      focusIndex = 0;
      render();
    });

    recallToggle.addEventListener("change", () => {
      recallMode = recallToggle.checked;
      render();
    });

    flipAllBtn.addEventListener("click", () => {
      const container = viewMode === "focus" ? focusMount : grid;
      container.querySelectorAll(".flip-card").forEach((card) => {
        card.classList.add("is-flipped");
        card.setAttribute("aria-pressed", "true");
      });
    });

    resetFlipsBtn.addEventListener("click", () => {
      const container = viewMode === "focus" ? focusMount : grid;
      container.querySelectorAll(".flip-card").forEach((card) => {
        card.classList.remove("is-flipped");
        card.setAttribute("aria-pressed", "false");
      });
    });

    shuffleBtn.addEventListener("click", () => {
      for (let i = orderedSigns.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = orderedSigns[i];
        orderedSigns[i] = orderedSigns[j];
        orderedSigns[j] = tmp;
      }
      focusIndex = 0;
      render();
    });

    resetMasterBtn.addEventListener("click", () => {
      masteredSet.clear();
      writeStore(STORAGE_KEYS.mastered, []);
      render();
    });

    prevBtn.addEventListener("click", () => {
      const list = getFiltered();
      if (!list.length) return;
      focusIndex = (focusIndex - 1 + list.length) % list.length;
      render();
    });

    nextBtn.addEventListener("click", () => {
      const list = getFiltered();
      if (!list.length) return;
      focusIndex = (focusIndex + 1) % list.length;
      render();
    });

    document.addEventListener("keydown", (event) => {
      if (viewMode !== "focus") return;
      if (document.activeElement && document.activeElement.tagName === "INPUT") return;
      if (event.key === "ArrowRight") nextBtn.click();
      if (event.key === "ArrowLeft") prevBtn.click();
    });

    render();
  }

  /* -----------------------------------------------------------------------
     Quiz Page: Interactive Assessment + Printable Hero Certificate
     ----------------------------------------------------------------------- */
  const QUIZ_BANK = [
    {
      category: "Signs",
      visual: SIGN_SVGS["R-01"],
      question: "What does this red eight-sided road sign instruct you to do?",
      options: [
        "Slow down slightly and keep moving",
        "Come to a complete halt behind the stop line",
        "Sound your horn before turning",
        "Park only on the right side"
      ],
      answer: 1,
      explain: "An octagon is used exclusively for STOP so you recognize it even from behind or in poor weather. Stop fully before the line."
    },
    {
      category: "Signs",
      visual: SIGN_SVGS["C-01"],
      question: "You see this triangle sign on your route. What should drivers expect ahead?",
      options: [
        "A railway crossing without gates",
        "A school zone where children may cross",
        "A one-way market lane",
        "A compulsory bicycle track"
      ],
      answer: 1,
      explain: "Red-bordered triangles are cautionary warnings. School Ahead warns drivers to slow down and watch for children stepping out."
    },
    {
      category: "Pedestrian",
      visual: `<svg viewBox="0 0 120 120" role="img" aria-label="Zebra crossing stripes icon"><rect x="8" y="20" width="104" height="80" rx="6" fill="#2f3938"/><rect x="18" y="30" width="84" height="9" fill="#ffffff"/><rect x="18" y="48" width="84" height="9" fill="#ffffff"/><rect x="18" y="66" width="84" height="9" fill="#ffffff"/><rect x="18" y="84" width="84" height="9" fill="#f2b418"/></svg>`,
      question: "Because India follows left-hand traffic, which order should you look before crossing?",
      options: [
        "Left, then Right, then cross running",
        "Straight ahead while watching your phone",
        "Right, then Left, then Right again",
        "Only Right, because the left lane is empty"
      ],
      answer: 2,
      explain: "Vehicles in the nearest lane approach from your right. Looking Right, Left, and Right again verifies both directions."
    },
    {
      category: "Signs",
      visual: SIGN_SVGS["R-04"],
      question: "Where is this circular sign strictly enforced?",
      options: [
        "Only on national highways",
        "Beside schools, hospitals, and silent zones",
        "At fuel stations only",
        "Inside car parking basements only"
      ],
      answer: 1,
      explain: "No Horn signs protect quiet zones around schools, hospitals, and libraries from unnecessary horn noise."
    },
    {
      category: "Signs",
      visual: SIGN_SVGS["M-02"],
      question: "What does a solid blue circular road sign indicate?",
      options: [
        "A mandatory rule — here, use the cycle track",
        "A warning about slippery pavement",
        "A strict No Cycling prohibition",
        "A roadside shop ahead"
      ],
      answer: 0,
      explain: "Solid blue circles indicate mandatory instructions. This one directs cyclists to use the dedicated cycle track."
    },
    {
      category: "Pedestrian",
      visual: `<svg viewBox="0 0 120 120" role="img" aria-label="Traffic signal showing amber light"><rect x="38" y="10" width="44" height="100" rx="10" fill="#161f1e"/><circle cx="60" cy="34" r="11" fill="#442828"/><circle cx="60" cy="60" r="11" fill="#f2b418"/><circle cx="60" cy="86" r="11" fill="#1a3b2e"/></svg>`,
      question: "The traffic signal turns amber as you reach the kerb. What is the safest choice?",
      options: [
        "Sprint quickly before it turns red",
        "Wait behind the kerb for the next full green signal",
        "Wave drivers to stop for you",
        "Walk half-way into the road and stop there"
      ],
      answer: 1,
      explain: "Amber means prepare to stop. Waiting behind the kerb gives you a full, calm crossing phase next."
    },
    {
      category: "Signs",
      visual: SIGN_SVGS["R-02"],
      question: "Why does the Give Way sign have a unique upside-down triangle shape?",
      options: [
        "To decorate city roundabouts",
        "To save metal on sign posts",
        "So drivers recognize instantly they must yield to main-road traffic",
        "To show that parking is free after 6 pm"
      ],
      answer: 2,
      explain: "Its inverted triangle silhouette is unmistakable even from a distance, signaling you to yield before joining priority traffic."
    },
    {
      category: "Riding & Vehicles",
      visual: `<svg viewBox="0 0 120 120" role="img" aria-label="Safety helmet illustration"><path d="M22 68c0-25 17-42 38-42 22 0 38 17 38 42v6H22z" fill="#f2b418" stroke="#161f1e" stroke-width="3.5"/><path d="M22 68h76v10H22z" fill="#161f1e"/><path d="M36 78l12 18h24l12-18" fill="none" stroke="#161f1e" stroke-width="4" stroke-linecap="round"/><rect x="52" y="92" width="16" height="7" rx="2" fill="#0e6b47"/></svg>`,
      question: "What makes a bicycle or two-wheeler helmet actually protect your head?",
      options: [
        "Hanging it loosely on the handlebar mirror",
        "Wearing it tilted far back behind your forehead",
        "Sitting level over your forehead with the chin strap buckled snugly",
        "Wearing it only on highways, not short trips"
      ],
      answer: 2,
      explain: "A helmet works only when it sits level across the forehead and its chin strap is fastened snugly so it cannot slip off."
    },
    {
      category: "Signs",
      visual: SIGN_SVGS["I-02"],
      question: "What information does this blue square sign share with road users?",
      options: [
        "A bus depot is 2 km ahead",
        "A hospital or medical centre is ahead",
        "Sleepy driver rest benches ahead",
        "Hotel rooms are available"
      ],
      answer: 1,
      explain: "Blue squares convey helpful informatory guidance. The red cross and bed indicate a hospital ahead — reduce speed and yield to ambulances."
    },
    {
      category: "Riding & Vehicles",
      visual: `<svg viewBox="0 0 120 120" role="img" aria-label="School bus stop lane icon"><rect x="16" y="28" width="88" height="58" rx="8" fill="#f2b418" stroke="#161f1e" stroke-width="3.5"/><rect x="24" y="38" width="22" height="18" rx="2" fill="#161f1e"/><rect x="50" y="38" width="22" height="18" rx="2" fill="#161f1e"/><rect x="76" y="38" width="20" height="18" rx="2" fill="#161f1e"/><circle cx="36" cy="86" r="10" fill="#161f1e"/><circle cx="84" cy="86" r="10" fill="#161f1e"/></svg>`,
      question: "After stepping off a school bus, what is the safest place to stand before crossing?",
      options: [
        "Right in front of the bus bumper so nobody sees you",
        "On the road side next to the bus door",
        "Well back on the pavement until the bus moves away and your view clears",
        "Between the bus and the car parked behind it"
      ],
      answer: 2,
      explain: "Tall buses create large blind spots. Step onto the pavement and wait until the bus pulls away so both you and passing drivers have a clear view."
    },
    {
      category: "Signs",
      visual: SIGN_SVGS["C-03"],
      question: "You spot this sign approaching a school entrance. What should you do?",
      options: [
        "Speed up to clear the bump quickly",
        "Slow down smoothly before reaching the speed breaker",
        "Swerve around the edge of the road",
        "Switch off your headlights"
      ],
      answer: 1,
      explain: "Slowing well before a speed breaker protects passengers, cyclists, and pedestrians near the entrance."
    },
    {
      category: "Pedestrian",
      visual: `<svg viewBox="0 0 120 120" role="img" aria-label="Rainy dusk safety triangle icon"><polygon points="60,14 106,96 14,96" fill="#0b4f9c" stroke="#161f1e" stroke-width="3" stroke-linejoin="round"/><path d="M40 60c0-11 9-20 20-20s20 9 20 20z" fill="#f2b418"/><line x1="60" y1="60" x2="60" y2="82" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/><path d="M60 82c0 4-6 4-6 0" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/></svg>`,
      question: "During rainy dusk weather, why must pedestrians give cars extra room?",
      options: [
        "Wet tarmac increases braking distance and rain reduces driver visibility",
        "Traffic rules stop applying after sunset",
        "Painted zebra lines glow brighter in rain",
        "Cars always drive slower than walkers"
      ],
      answer: 0,
      explain: "Tyres grip less on wet roads and wipers cannot clear every droplet — wearing bright/reflective gear and waiting for full stops saves lives."
    }
  ];

  function initQuizPage() {
    const startView = document.querySelector("[data-quiz-start]");
    if (!startView) return;

    const activeView = document.querySelector("[data-quiz-active]");
    const resultsView = document.querySelector("[data-quiz-results]");
    const modeBtns = document.querySelectorAll("[data-quiz-len]");
    const beginBtn = document.querySelector("[data-quiz-begin]");
    const bestEl = document.querySelector("[data-quiz-best]");
    const bestBanner = document.querySelector("[data-stat-best]");

    const qCountEl = document.querySelector("[data-q-count]");
    const qScoreEl = document.querySelector("[data-q-score]");
    const trackEl = document.querySelector("[data-q-track]");
    const qVisualEl = document.querySelector("[data-q-visual]");
    const qCatEl = document.querySelector("[data-q-cat]");
    const qTextEl = document.querySelector("[data-q-text]");
    const qOptsEl = document.querySelector("[data-q-options]");
    const qExplainEl = document.querySelector("[data-q-explain]");
    const qNextBtn = document.querySelector("[data-q-next]");

    const resScore = document.querySelector("[data-res-score]");
    const resPct = document.querySelector("[data-res-pct]");
    const resGrade = document.querySelector("[data-res-grade]");
    const resMsg = document.querySelector("[data-res-msg]");
    const retakeBtn = document.querySelector("[data-quiz-retake]");
    const printBtn = document.querySelector("[data-print-cert]");

    const certNameInput = document.querySelector("[data-cert-name-input]");
    const certClassInput = document.querySelector("[data-cert-class-input]");
    const certName = document.querySelector("[data-cert-name]");
    const certMeta = document.querySelector("[data-cert-meta]");

    let selectedLen = 5;
    let questions = [];
    let index = 0;
    let score = 0;
    let answered = false;
    let history = [];

    function readBest() {
      return readStore(STORAGE_KEYS.quizBest, null);
    }

    function updateBestUI() {
      const best = readBest();
      const text = best ? `${best.pct}% (${best.score}/${best.total})` : "No run yet";
      if (bestEl) bestEl.textContent = `Best score on this device: ${text}`;
      if (bestBanner) bestBanner.textContent = best ? `${best.pct}%` : "—";
    }

    function pickQuestions(len) {
      const pool = QUIZ_BANK.slice();
      for (let i = pool.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = pool[i];
        pool[i] = pool[j];
        pool[j] = tmp;
      }
      return pool.slice(0, len);
    }

    function renderTrack() {
      trackEl.innerHTML = questions
        .map((_, idx) => {
          let cls = "quiz-track__seg";
          if (idx < history.length) {
            cls += history[idx] ? " is-correct" : " is-wrong";
          } else if (idx === index) {
            cls += " is-current";
          }
          return `<span class="${cls}" aria-hidden="true"></span>`;
        })
        .join("");
    }

    function renderQuestion() {
      const q = questions[index];
      answered = false;
      qCountEl.textContent = `Question ${index + 1} of ${questions.length}`;
      qScoreEl.textContent = `Score: ${score}`;
      qVisualEl.innerHTML = q.visual;
      qCatEl.textContent = q.category;
      qTextEl.textContent = q.question;
      qExplainEl.hidden = true;
      qNextBtn.hidden = true;
      renderTrack();

      qOptsEl.innerHTML = q.options
        .map(
          (opt, idx) => `
          <button type="button" class="quiz-opt" data-opt-idx="${idx}">
            <span class="quiz-opt__key">${idx + 1}</span>
            <span>${opt}</span>
          </button>`
        )
        .join("");
    }

    function selectOption(optIdx) {
      if (answered) return;
      answered = true;
      const q = questions[index];
      const isRight = optIdx === q.answer;
      history.push(isRight);
      if (isRight) score += 1;

      qScoreEl.textContent = `Score: ${score}`;
      qOptsEl.querySelectorAll(".quiz-opt").forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === q.answer) btn.classList.add("is-correct");
        else if (idx === optIdx && !isRight) btn.classList.add("is-wrong");
      });

      qExplainEl.hidden = false;
      qExplainEl.setAttribute("data-tone", isRight ? "ok" : "wrong");
      qExplainEl.innerHTML = `<strong>${isRight ? "✓ Correct answer" : "✕ Not quite — here is why"}</strong><p>${q.explain}</p>`;

      qNextBtn.textContent = index === questions.length - 1 ? "View results & certificate" : "Next question →";
      qNextBtn.hidden = false;
      renderTrack();
    }

    function updateCertificate() {
      const pct = Math.round((score / questions.length) * 100);
      const name = certNameInput.value.trim() || "Road Safety Hero";
      const cls = certClassInput.value.trim();
      const dateStr = new Date().toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric"
      });
      certName.textContent = name;
      certMeta.textContent = `${cls ? cls + " · " : ""}Scored ${score} of ${questions.length} (${pct}%) on ${dateStr}`;
    }

    function showResults() {
      activeView.hidden = true;
      resultsView.hidden = false;

      const pct = Math.round((score / questions.length) * 100);
      resScore.textContent = `${score} / ${questions.length}`;
      resPct.textContent = `${pct}%`;

      let grade = "Rising Scout";
      let msg = "Review the flipped sign deck and retake the quiz to boost your score.";
      if (pct >= 90) {
        grade = "Road Safety Champion";
        msg = "Outstanding road sense. Share these habits when walking or cycling to school.";
      } else if (pct >= 70) {
        grade = "Street-Smart Hero";
        msg = "Strong grasp of signs and crossings. A quick review of the missed rules will lock it in.";
      }
      resGrade.textContent = grade;
      resMsg.textContent = msg;

      const prevBest = readBest();
      if (!prevBest || pct > prevBest.pct || (pct === prevBest.pct && questions.length >= prevBest.total)) {
        writeStore(STORAGE_KEYS.quizBest, { pct, score, total: questions.length });
      }
      updateBestUI();

      const savedPledge = readStore(STORAGE_KEYS.pledgeName, "");
      if (savedPledge && !certNameInput.value) {
        certNameInput.value = savedPledge;
      }
      updateCertificate();
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedLen = Number(btn.getAttribute("data-quiz-len"));
        modeBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      });
    });

    beginBtn.addEventListener("click", () => {
      questions = pickQuestions(selectedLen);
      index = 0;
      score = 0;
      history = [];
      startView.hidden = true;
      resultsView.hidden = true;
      activeView.hidden = false;
      renderQuestion();
    });

    qOptsEl.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-opt-idx]");
      if (!btn) return;
      selectOption(Number(btn.getAttribute("data-opt-idx")));
    });

    document.addEventListener("keydown", (event) => {
      if (activeView.hidden) return;
      if (["1", "2", "3", "4"].includes(event.key) && !answered) {
        selectOption(Number(event.key) - 1);
      } else if (event.key === "Enter" && answered && !qNextBtn.hidden) {
        qNextBtn.click();
      }
    });

    qNextBtn.addEventListener("click", () => {
      if (index < questions.length - 1) {
        index += 1;
        renderQuestion();
      } else {
        showResults();
      }
    });

    retakeBtn.addEventListener("click", () => {
      resultsView.hidden = true;
      startView.hidden = false;
    });

    certNameInput.addEventListener("input", updateCertificate);
    certClassInput.addEventListener("input", updateCertificate);
    printBtn.addEventListener("click", () => window.print());

    updateBestUI();
  }

  /* -----------------------------------------------------------------------
     About Page: Interactive Daily Commute Safety Checklist
     ----------------------------------------------------------------------- */
  function initAboutChecklist() {
    const root = document.querySelector("[data-checklist-root]");
    if (!root) return;

    const CHECKLISTS = {
      walk: [
        "Use the paved footpath and walk facing oncoming traffic if no footpath exists.",
        "Keep headphones off and phone inside your bag when approaching any road crossing.",
        "Step onto zebra crossings only after looking Right, Left, and Right again.",
        "Avoid stepping out from behind parked buses, autos, or vans.",
        "Wear a bright bag strip or reflective tag during early morning or rainy evenings."
      ],
      cycle: [
        "Fasten a properly fitted helmet level across your forehead before moving.",
        "Test both front and rear brakes plus the bicycle bell each morning.",
        "Ride single file along the left edge or marked cycle track.",
        "Signal turns clearly with your arm before changing lane position.",
        "Keep reflectors or a steady white front light on during low daylight."
      ],
      ride: [
        "Wait in a straight queue well behind the kerb until the bus stops completely.",
        "Sit down immediately and keep bags tucked away from the aisle.",
        "Fasten seatbelts in every car or van seat — front and back.",
        "Exit on the pavement side of the vehicle whenever possible.",
        "Keep heads, hands, and elbows strictly inside the window frame."
      ]
    };

    const tabBtns = root.querySelectorAll("[data-check-tab]");
    const listEl = root.querySelector("[data-check-list]");
    const progEl = root.querySelector("[data-check-progress]");
    const resetBtn = root.querySelector("[data-check-reset]");

    let mode = "walk";
    let checked = readStore(STORAGE_KEYS.checklist, {});

    function render() {
      const items = CHECKLISTS[mode];
      let done = 0;

      listEl.innerHTML = items
        .map((text, idx) => {
          const key = `${mode}_${idx}`;
          const isChecked = Boolean(checked[key]);
          if (isChecked) done += 1;
          return `
            <li class="checklist-item">
              <label class="checklist-label${isChecked ? " is-checked" : ""}">
                <input type="checkbox" data-check-key="${key}" ${isChecked ? "checked" : ""}>
                <span>${text}</span>
              </label>
            </li>`;
        })
        .join("");

      progEl.textContent = `${done} / ${items.length} checked`;
    }

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        mode = btn.getAttribute("data-check-tab");
        tabBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        render();
      });
    });

    listEl.addEventListener("change", (event) => {
      const input = event.target.closest("[data-check-key]");
      if (!input) return;
      const key = input.getAttribute("data-check-key");
      checked[key] = input.checked;
      writeStore(STORAGE_KEYS.checklist, checked);
      render();
    });

    resetBtn.addEventListener("click", () => {
      CHECKLISTS[mode].forEach((_, idx) => {
        delete checked[`${mode}_${idx}`];
      });
      writeStore(STORAGE_KEYS.checklist, checked);
      render();
    });

    render();
  }

  /* -----------------------------------------------------------------------
     Boot
     ----------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initNav();
    initHomeSignPreview();
    initSafetyDrill();
    initPledge();
    initSignsPage();
    initQuizPage();
    initAboutChecklist();
  });
})();
