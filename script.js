// ====== Data: simple, clear milestones ======
// Add more by copying the template at the bottom.
const MILESTONES = [
  {
    name: "ENIAC (Electronic Numerical Integrator and Computer)",
    year: 1945,
    brief:
      "Among the first general-purpose electronic computers. It replaced slower electromechanical relays and manual calculation.",
    impact: [
      "Thousands of operations per second—much faster than relay-based machines.",
      "Electronic switching cut delays from milliseconds to microseconds.",
      "Proved that fully electronic, programmable computing could deliver dramatic speedups."
    ]
  },
  {
    name: "Transistor",
    year: 1947,
    brief:
      "A tiny solid-state switch that replaced bulky, fragile vacuum tubes. Enabled smaller, cooler, and more reliable computers.",
    impact: [
      "Lower power and heat allowed much denser logic.",
      "Faster switching enabled higher clock speeds.",
      "Huge reliability gains reduced failures and downtime."
    ]
  },
  {
    name: "Microprocessor (Intel 4004)",
    year: 1971,
    brief:
      "Placed the CPU on a single chip. Replaced multi-board CPUs assembled from many ICs.",
    impact: [
      "Cut cost and size—made personal and embedded computers possible.",
      "Short internal wiring improved speed and latency.",
      "Rapid generations brought multi-MHz performance to affordable machines."
    ]
  },
  {
    name: "World Wide Web (HTTP + HTML)",
    year: 1991,
    brief:
      "Linked documents/apps over the Internet. Replaced isolated hypertext and many heavyweight client/server UIs.",
    impact: [
      "Stateless HTTP scaled well and allowed caching to reduce latency.",
      "Browsers and CDNs improved transfer and render performance.",
      "Enabled thin clients: servers did heavy compute, speeding experiences on modest devices."
    ]
  },
  {
    name: "Solid-State Drive (SSD)",
    year: 2006,
    brief:
      "Flash storage with no moving parts. Replaced HDDs for performance-sensitive work.",
    impact: [
      "Latency dropped from milliseconds to microseconds—apps and boots feel 2–10× faster.",
      "IOPS jumped from hundreds (HDD) to tens/hundreds of thousands (SSD).",
      "Multitasking responsiveness improved thanks to near-zero seek time."
    ]
  },
  {
    name: "AI Accelerators (e.g., TPU)",
    year: 2016,
    brief:
      "Chips specialized for matrix/tensor math. Replaced general CPUs for many AI workloads.",
    impact: [
      "Far more operations per watt for training and inference.",
      "On-chip memory + fast interconnects reduce data-movement bottlenecks.",
      "Lower inference latency (hundreds → tens of ms) for vision and speech."
    ]
  }
];

// ====== Hook HTML elements ======
const timelineEl = document.getElementById("timeline");
const countText  = document.getElementById("countText");
const yearSpan   = document.getElementById("yearSpan");

// Show current year in footer
yearSpan.textContent = new Date().getFullYear();

// ====== Render one milestone card ======
function cardHTML(m) {
  return `
    <article class="m-card">
      <h2 class="m-title">${m.name}</h2>
      <div class="m-year">Year: ${m.year}</div>
      <p class="m-brief">${m.brief}</p>
      <div class="m-actions">
        <button class="toggle">Show Performance Impact</button>
      </div>
      <div class="m-impact">
        <ul>
          ${m.impact.map(i => `<li>${i}</li>`).join("")}
        </ul>
      </div>
    </article>
  `;
}

// ====== Render all milestones ======
function renderAll(list) {
  // Sort by year ascending so it reads like a timeline
  const sorted = [...list].sort((a, b) => a.year - b.year);
  timelineEl.innerHTML = sorted.map(cardHTML).join("");
  countText.textContent = `${sorted.length} milestone(s) shown`;

  // Add click event to each toggle button
  const cards = timelineEl.querySelectorAll(".m-card");
  cards.forEach(card => {
    const btn = card.querySelector(".toggle");
    const impact = card.querySelector(".m-impact");
    btn.addEventListener("click", () => {
      const isOpen = impact.style.display === "block";
      impact.style.display = isOpen ? "none" : "block";
      btn.textContent = isOpen ? "Show Performance Impact" : "Hide Performance Impact";
    });
  });
}

// First render
renderAll(MILESTONES);

/* ====== TEMPLATE to add your own milestone (copy, edit, paste into MILESTONES) ======
{
  name: "Your Innovation Name",
  year: 2000,
  brief: "2–3 sentences: what it is and what it replaced.",
  impact: [
    "3–5 sentences connecting to real performance changes.",
    "Mention specific improvements (latency, throughput, IOPS, power/watt, speedups).",
    "Keep each bullet short and clear."
  ]
}
*/
