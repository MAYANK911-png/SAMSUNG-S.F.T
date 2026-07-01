/* ==========================================
   PROJECT RE:BOOT - FINAL CLEAN VERSION
========================================== */

let devices = [];
let inventory = [];
let reusedDevices = 0;

/* =========================
   INIT
========================= */

document.addEventListener("DOMContentLoaded", () => {
    setupNavigation();
    updateUI();
    showPage("dashboard");
});

/* =========================
   NAVIGATION
========================= */

function setupNavigation() {

    document.querySelectorAll("nav button").forEach(btn => {

        btn.addEventListener("click", () => {

            const page = btn.getAttribute("data-page");
            if (page) showPage(page);

        });

    });

}

function showPage(id) {

    document.querySelectorAll(".page").forEach(p => {
        p.classList.add("hidden");
    });

    const target = document.getElementById(id);
    if (target) target.classList.remove("hidden");

}

/* =========================
   ADD DEVICE
========================= */

function addDevice() {

    const brand = document.getElementById("brand").value.trim();
    const model = document.getElementById("model").value.trim();

    if (!brand || !model) {
        alert("Enter Brand and Model");
        return;
    }

    const device = {
        brand,
        model,
        camera: document.getElementById("camera").value,
        battery: document.getElementById("battery").value,
        wifi: document.getElementById("wifi").value,
        cpu: document.getElementById("cpu").value
    };

    devices.push(device);

    inventory.push(
        { component: "Camera", status: device.camera, brand, model },
        { component: "Battery", status: device.battery, brand, model },
        { component: "WiFi", status: device.wifi, brand, model },
        { component: "CPU", status: device.cpu, brand, model }
    );

    clearForm();
    updateUI();

    alert("Device added successfully!");
}

/* =========================
   CLEAR FORM
========================= */

function clearForm() {

    ["brand", "model"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = "";
    });

}

/* =========================
   UI UPDATE
========================= */

function updateUI() {

    const dDevices = document.getElementById("dDevices");
    const dComponents = document.getElementById("dComponents");
    const dReused = document.getElementById("dReused");

    if (dDevices) dDevices.textContent = devices.length;
    if (dComponents) dComponents.textContent = inventory.length;
    if (dReused) dReused.textContent = reusedDevices;

    renderInventory();
}

/* =========================
   INVENTORY (CARDS)
========================= */

function renderInventory() {

    const container = document.getElementById("inventoryList");
    if (!container) return;

    container.innerHTML = "";

    inventory.forEach(item => {

        container.innerHTML += `
        <div class="device-card">
            <h3>${item.component}</h3>
            <p><b>Brand:</b> ${item.brand}</p>
            <p><b>Model:</b> ${item.model}</p>
            <p><b>Status:</b> ${item.status}</p>
        </div>
        `;
    });
}

/* =========================
   REUSE ENGINE (SCORING SYSTEM)
========================= */

function runEngine() {

    const output = document.getElementById("output");
    if (!output) return;

    const scoreRules = {
        CCTV: { camera: 4, cpu: 3 },
        POWER: { battery: 5 },
        IOT: { wifi: 3, cpu: 3 }
    };

    function score(device, rule) {
        let s = 0;
        for (let k in rule) {
            if (device[k] === "Working") s += rule[k];
        }
        return s;
    }

    let html = "";

    devices.forEach(device => {

        let options = [
            {
                name: "📷 CCTV Surveillance Device",
                score: score(device, scoreRules.CCTV),
                use: "Security / Monitoring"
            },
            {
                name: "🔋 Power Backup Module",
                score: score(device, scoreRules.POWER),
                use: "Emergency Charging"
            },
            {
                name: "📡 IoT Node",
                score: score(device, scoreRules.IOT),
                use: "Smart Connectivity"
            }
        ];

        options.sort((a, b) => b.score - a.score);

        const best = options[0];

        if (best.score > 0) reusedDevices++;

        html += `
        <div class="device-card">
            <h2>${device.brand} ${device.model}</h2>

            <h4>Best Reuse Option</h4>

            <p><b>${best.name}</b></p>
            <p>Score: ${best.score}</p>
            <p><i>${best.use}</i></p>

            <hr>

            <small>All Options:</small>
            ${options.map(o => `
                <p>${o.name} - Score ${o.score}</p>
            `).join("")}
        </div>
        `;
    });

    output.innerHTML = html;

    updateUI();
}