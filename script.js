// FESTIVAL DATABASE
const FESTIVALS = [
    {
        name: "Sankranti Windriders",
        month: "January Update",
        visuals: "Golden harvest fields under clear blue skies filled with thousands of colorful drifting kites (patangs).",
        map: "Crop fields turn gold. Launch pads are replaced with giant wind-up fans that launch players into glide mode.",
        music: "Upbeat acoustic instruments, local flutes, and dhadd rhythms.",
        bpName: "Uttarayana Rise",
        bpReward: "Wind-infused flying warrior suit (Tier 100).",
        monetization: "Golden Harvest Weapon Wraps + Sikka Booster Bundle.",
        colors: { primary: "#ff6b00", secondary: "#ffb700", glow: "rgba(255, 107, 0, 0.4)" }
    },
    {
        name: "Warrior's Path (Mahashivratri)",
        month: "February Update",
        visuals: "Deep blue and violet tones, misty mountain valleys, and glowing crescent moon skyboxes.",
        map: "Ancient shrines light up with glowing blue flames. Traces of sacred ash drift in high altitude areas.",
        music: "Deep chants, meditative flutes, and thunderous temple drum rolls.",
        bpName: "Tandava Ascendant",
        bpReward: "Neelkanth Ascended Armor with smoke trail effects.",
        monetization: "Trishul Melee skin + Ancient copper cosmetic bundles.",
        colors: { primary: "#4d0099", secondary: "#00ccff", glow: "rgba(77, 0, 153, 0.4)" }
    },
    {
        name: "Holi Color-Storm",
        month: "March Update",
        visuals: "Hyper-vibrant color explosions. Impact craters, buildings, and smoke trails are doused in colored powders (gulal).",
        map: "Water bodies are filled with colored water. Specially placed paint barrels explode when shot, blinding players with color splatters.",
        music: "High-tempo folk fusion with modern electronic synthesizer beats.",
        bpName: "Rang Barse",
        bpReward: "Color-shifting neon combat suit and paint-splattered weapons.",
        monetization: "Holi Color-Burst Crates + Multi-color smoke grenades.",
        colors: { primary: "#ff0077", secondary: "#00ffcc", glow: "rgba(255, 0, 119, 0.4)" }
    },
    {
        name: "New Dawn (Ugadi / Vishu)",
        month: "April Update",
        visuals: "Bright spring green hues, floral arches over city entrances, and golden flower rains.",
        map: "Traditional rangoli designs cover landing zones. Holy neem-leaf archways grant healing speed-boosts.",
        music: "Carnatic violin solos mixed with Punjabi dhol beats.",
        bpName: "Samvatsar Glory",
        bpReward: "Royal gold-trimmed warrior uniform with traditional dhoti styling.",
        monetization: "Floral weapon skins + Premium Vishu coin crates.",
        colors: { primary: "#00994d", secondary: "#ffb700", glow: "rgba(0, 153, 77, 0.4)" }
    },
    {
        name: "Ganga Guardians",
        month: "May Update",
        visuals: "Cool river blues, mist rising from water channels, and floating clay lamps (diyas).",
        map: "Water levels rise, expanding the canal systems of the Kerala Backwaters map for aquatic vehicular combat.",
        music: "Relaxing sitar lines backed by flowing water soundscapes.",
        bpName: "Jal Shakti",
        bpReward: "Water-elemental heavy armor with animated current flows.",
        monetization: "Water-droplet weapon muzzle effects + Houseboat skins.",
        colors: { primary: "#0088ff", secondary: "#e6f2ff", glow: "rgba(0, 136, 255, 0.4)" }
    },
    {
        name: "Monsoon Mayhem",
        month: "June Update",
        visuals: "Dark overcast skies, torrential rain storms, and frequent thunderous lightning flashes.",
        map: "Muddy terrain reduces vehicle handling but dampens footstep sounds. Flooded lowlands offer new rotation paths.",
        music: "Heavy rock riffs blended with traditional classical percussion.",
        bpName: "Varuna's Storm",
        bpReward: "Lightning-infused tactical commando suit with sparks.",
        monetization: "Raincoat hero cosmetics + Weatherproof weapon finishes.",
        colors: { primary: "#1a2a6c", secondary: "#b21f1f", glow: "rgba(26, 42, 108, 0.4)" }
    },
    {
        name: "Temple Protectors",
        month: "July Update",
        visuals: "Golden hour sunbeams shining through historic stone ruins, monolithic stone textures.",
        map: "Secret chambers open within ruins containing high-value loot chests protected by temple automation guardians.",
        music: "Vedic chanting backed by majestic brass horn arrays.",
        bpName: "Dharma Knights",
        bpReward: "Ancient bronze and granite carved heavy combat gear.",
        monetization: "Stone-textured weapon skins + Guard posture emotes.",
        colors: { primary: "#8c5b00", secondary: "#ffd700", glow: "rgba(140, 91, 0, 0.4)" }
    },
    {
        name: "Freedom Rebellion",
        month: "August Update",
        visuals: "Patriotic tri-color smoke trails, national flag banners, and bright blue skyboxes.",
        map: "Urban cities fly large decorative banners. Victory podiums play instrumental anthems.",
        music: "Orchestral brass and patriotic marching drums.",
        bpName: "Swaraj",
        bpReward: "Modern tactical uniform inspired by elite Indian commandos.",
        monetization: "Swaraj Weapon Pack (Proceeds fund regional esports).",
        colors: { primary: "#ff9933", secondary: "#128807", glow: "rgba(255, 153, 51, 0.4)" }
    },
    {
        name: "Dussehra Victory",
        month: "September Update",
        visuals: "Massive straw effigies (Ravana) stand in open fields, illuminated by crackling sparks.",
        map: "The effigies can be set on fire with fire-weapons to release legendary cargo boxes containing top-tier loot.",
        music: "Energetic brass fanfares and traditional war drums.",
        bpName: "Vijayadashami Warrior",
        bpReward: "Demon-hunter armor set with glowing golden eyes.",
        monetization: "Flame-trail bow skins + Incendiary bullet effects.",
        colors: { primary: "#cc0000", secondary: "#ffaa00", glow: "rgba(204, 0, 0, 0.4)" }
    },
    {
        name: "Navratri Dance of War",
        month: "October Update",
        visuals: "Midnight settings illuminated by colorful fairy lights, paper lanterns, and clay oil lamps.",
        map: "Circular dance spaces (Garba circles) become capture zones that grant squad healing and speed buffs.",
        music: "High-tempo folk dholaks mixed with electric guitar solos.",
        bpName: "Shakti Path",
        bpReward: "Festive traditional combat gear integrated with light plates.",
        monetization: "Garba victory dance emotes + Glowing neon weapon wraps.",
        colors: { primary: "#e60067", secondary: "#ffcc00", glow: "rgba(230, 0, 103, 0.4)" }
    },
    {
        name: "Diwali Firestorm",
        month: "November Update",
        visuals: "Thousands of floating lanterns in the sky, bright sparkling fireworks firing off randomly.",
        map: "Safe zones are brightly lit by clay lamps, while the Agni Chakra burns with a brilliant golden light.",
        music: "Grand fusion of classical sitar, flutes, and modern synthwave.",
        bpName: "Deepavali Lightbringer",
        bpReward: "Highly detailed, glowing gold skin that leaves trail effects.",
        monetization: "Premium Diwali Firecracker Crates + Floating lantern glider skin.",
        colors: { primary: "#ffaa00", secondary: "#ff3300", glow: "rgba(255, 170, 0, 0.4)" }
    },
    {
        name: "Himalayan Winter Siege",
        month: "December Update",
        visuals: "Snowstorms covering the maps, frozen river basins, and white-out fog conditions.",
        map: "Ice patches allow players to slide up to 5 meters. Snowboards replace standard land vehicles.",
        music: "Somber acoustic guitar, strings, and cold wind chimes.",
        bpName: "Himadri Ranger",
        bpReward: "White camouflage winter combat gear with fur linings.",
        monetization: "Glacier weapon skins + Snowmobile customized skins.",
        colors: { primary: "#00b3ff", secondary: "#ffffff", glow: "rgba(0, 179, 255, 0.4)" }
    }
];

// HERO DATABASE
const HEROES = {
    rudra: {
        name: "Rudra",
        region: "Telugu / Tamil Guard",
        quote: "\"The wall stands because I stand.\"",
        active: "Vajra Shield",
        activeDesc: "Deploys a stationary energy barrier (2.5m wide, 200 HP) that blocks bullets for 6 seconds. Teammates can shoot through it from behind.",
        passive: "Fortitude",
        passiveDesc: "Revives fallen teammates 20% faster.",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop",
        demoType: "shield"
    },
    ananya: {
        name: "Ananya",
        region: "Northeast India Hunter",
        quote: "\"The jungle hears you before you step.\"",
        active: "Vayu Sight",
        activeDesc: "Releases a mechanical falcon that flies forward, highlighting enemies within 30 meters on the minimap for 4 seconds.",
        passive: "Forest Walk",
        passiveDesc: "Footstep sounds are 25% quieter when walking on dirt, grass, or sand.",
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&auto=format&fit=crop",
        demoType: "sonar"
    },
    kabir: {
        name: "Kabir",
        region: "Hindi / Punjabi Commando",
        quote: "\"Speed and surprise. Nothing else matters.\"",
        active: "Smoke Screen",
        activeDesc: "Fires a wrist-mounted canister that deploys a 5m wide smoke cloud instantly.",
        passive: "Ammo Scout",
        passiveDesc: "Displays matching ammo crates on the HUD within a 15-meter range.",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop",
        demoType: "smoke"
    },
    meera: {
        name: "Meera",
        region: "Kerala / Malayalam Expert",
        quote: "\"Flow like river, strike like lightning.\"",
        active: "Prana Dash",
        activeDesc: "Performs a fast 4-meter forward slide. If she hits an enemy, she deals 40 melee damage and staggers them.",
        passive: "Swift Reflex",
        passiveDesc: "Reduces weapon swap time by 30%.",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop",
        demoType: "dash"
    }
};

// WEAPON DATABASE
const WEAPONS = {
    vajra: {
        damage: 33,
        firerate: "720 RPM",
        range: "60m",
        recoilX: 6,
        recoilY: 15,
        spread: 8,
        fireDelay: 83 // ms between shots
    },
    chetak: {
        damage: 19,
        firerate: "950 RPM",
        range: "20m",
        recoilX: 4,
        recoilY: 10,
        spread: 12,
        fireDelay: 63
    },
    pinaka: {
        damage: 105,
        firerate: "30 RPM",
        range: "300m",
        recoilX: 1,
        recoilY: 30,
        spread: 2,
        fireDelay: 2000
    }
};

// CHAKRA SYSTEM CONFIG
const CHAKRA_PHASES = {
    1: { diameter: 1200, wait: 90, shrink: 60, damage: 1, armor: 0, desc: "Minimap reveals vehicle spawn zones." },
    2: { diameter: 800, wait: 75, shrink: 45, damage: 2, armor: 0, desc: "Healing items take 15% longer to cast." },
    3: { diameter: 500, wait: 60, shrink: 45, damage: 4, armor: 3, desc: "Armor damage begins (3% durability/s)." },
    4: { diameter: 250, wait: 45, shrink: 30, damage: 6, armor: 5, desc: "Radar systems disabled (No footsteps on HUD)." },
    5: { diameter: 100, wait: 30, shrink: 30, damage: 10, armor: 8, desc: "Tactical abilities have 50% longer cooldowns." },
    6: { diameter: 10, wait: 15, shrink: 15, damage: 20, armor: 10, desc: "Complete combustion phase." }
};

// PAGE LIFECYCLE
document.addEventListener("DOMContentLoaded", () => {
    initTabs();
    initFestivalSelector();
    initHeroSelector();
    initRecoilSimulator();
    initChakraSimulator();
    initFinanceCalculator();
});

// TAB SYSTEM
function initTabs() {
    const tabs = document.querySelectorAll(".nav-tab");
    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            
            const target = tab.getAttribute("data-target");
            switchTab(target);
        });
    });
}

function switchTab(tabId) {
    const contents = document.querySelectorAll(".tab-content");
    contents.forEach(content => {
        content.classList.remove("active");
    });
    document.getElementById(tabId).classList.add("active");
    
    // Trigger canvas resets/initializations if needed
    if (tabId === "tab-roster") {
        resetAbilityCanvas();
    } else if (tabId === "tab-combat") {
        resetTargetCanvas();
    } else if (tabId === "tab-chakra") {
        drawChakraMap(1);
    }
}

// FESTIVAL SELECTOR
function initFestivalSelector() {
    const buttons = document.querySelectorAll(".month-btn");
    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            buttons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const monthIdx = parseInt(btn.getAttribute("data-month"));
            updateFestivalDisplay(monthIdx);
        });
    });
}

function updateFestivalDisplay(idx) {
    const fest = FESTIVALS[idx];
    document.getElementById("fest-month-name").innerText = fest.month;
    document.getElementById("fest-title").innerText = fest.name;
    document.getElementById("fest-visuals").innerText = fest.visuals;
    document.getElementById("fest-map").innerText = fest.map;
    document.getElementById("fest-music").innerText = fest.music;
    document.getElementById("fest-bp-name").innerText = fest.bpName;
    document.getElementById("fest-bp-reward").innerText = fest.bpReward;
    document.getElementById("fest-monetization").innerText = fest.monetization;
    
    // Apply theme coloring dynamically
    document.documentElement.style.setProperty('--primary', fest.colors.primary);
    document.documentElement.style.setProperty('--secondary', fest.colors.secondary);
    document.documentElement.style.setProperty('--primary-glow', fest.colors.glow);
}

// HERO SELECTOR & SKILL VISUALIZER
let abilityAnimId = null;
let abilityCanvas, abilityCtx;

function initHeroSelector() {
    const thumbs = document.querySelectorAll(".hero-thumbnail");
    thumbs.forEach(thumb => {
        thumb.addEventListener("click", () => {
            thumbs.forEach(t => t.classList.remove("active"));
            thumb.classList.add("active");
            
            const heroKey = thumb.getAttribute("data-hero");
            updateHeroDisplay(heroKey);
        });
    });

    abilityCanvas = document.getElementById("ability-canvas");
    abilityCtx = abilityCanvas.getContext("2d");
    
    document.getElementById("btn-trigger-ability").addEventListener("click", () => {
        const activeHeroKey = document.querySelector(".hero-thumbnail.active").getAttribute("data-hero");
        triggerAbility(HEROES[activeHeroKey].demoType);
    });
}

function updateHeroDisplay(key) {
    const hero = HEROES[key];
    document.getElementById("hero-name").innerText = hero.name;
    document.getElementById("hero-region").innerText = hero.region;
    document.getElementById("hero-quote").innerText = hero.quote;
    document.getElementById("hero-active-name").innerText = hero.active;
    document.getElementById("hero-active-desc").innerText = hero.activeDesc;
    document.getElementById("hero-passive-name").innerText = hero.passive;
    document.getElementById("hero-passive-desc").innerText = hero.passiveDesc;
    
    document.getElementById("hero-avatar-large").style.backgroundImage = `url('${hero.avatar}')`;
    
    resetAbilityCanvas();
}

function resetAbilityCanvas() {
    if (abilityAnimId) {
        cancelAnimationFrame(abilityAnimId);
        abilityAnimId = null;
    }
    // Match dimensions
    abilityCanvas.width = abilityCanvas.parentElement.clientWidth;
    abilityCanvas.height = abilityCanvas.parentElement.clientHeight;
    
    abilityCtx.fillStyle = "#050407";
    abilityCtx.fillRect(0, 0, abilityCanvas.width, abilityCanvas.height);
    
    abilityCtx.fillStyle = "#333";
    abilityCtx.font = "14px Space Grotesk";
    abilityCtx.textAlign = "center";
    abilityCtx.fillText("Ready to Simulate Skill Activation...", abilityCanvas.width/2, abilityCanvas.height/2 + 5);
}

function triggerAbility(type) {
    if (abilityAnimId) cancelAnimationFrame(abilityAnimId);
    
    let startTime = performance.now();
    let duration = 3000; // 3 seconds simulation
    
    // Shield animation settings
    let shieldRadius = 0;
    // Sonar pulse settings
    let pulses = [];
    // Smoke settings
    let particles = [];
    // Dash settings
    let dashProgress = 0;

    function drawLoop(now) {
        let elapsed = now - startTime;
        let progress = Math.min(elapsed / duration, 1.0);
        
        abilityCtx.fillStyle = "#050407";
        abilityCtx.fillRect(0, 0, abilityCanvas.width, abilityCanvas.height);
        
        const cx = abilityCanvas.width / 2;
        const cy = abilityCanvas.height / 2;
        
        if (type === "shield") {
            // Draw a pulsing dome force field
            shieldRadius = 50 + Math.sin(now * 0.01) * 5;
            abilityCtx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--primary');
            abilityCtx.lineWidth = 3;
            abilityCtx.shadowBlur = 15;
            abilityCtx.shadowColor = getComputedStyle(document.documentElement).getPropertyValue('--primary');
            
            abilityCtx.beginPath();
            abilityCtx.arc(cx, cy, shieldRadius, Math.PI, 0);
            abilityCtx.stroke();
            
            // Grid hexagons inside shield
            abilityCtx.fillStyle = "rgba(255, 107, 0, 0.1)";
            abilityCtx.beginPath();
            abilityCtx.arc(cx, cy, shieldRadius, Math.PI, 0);
            abilityCtx.fill();
            
            abilityCtx.shadowBlur = 0;
            abilityCtx.fillStyle = "#fff";
            abilityCtx.fillText("VAJRA SHIELD: ACTIVE (" + ((duration - elapsed)/1000).toFixed(1) + "s)", cx, cy + 30);
            
        } else if (type === "sonar") {
            // Radial radar sweep
            if (Math.random() < 0.05) {
                pulses.push({ radius: 0, max: 150, alpha: 1.0 });
            }
            
            abilityCtx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--secondary');
            abilityCtx.shadowColor = getComputedStyle(document.documentElement).getPropertyValue('--secondary');
            
            pulses.forEach((p, idx) => {
                p.radius += 2.5;
                p.alpha = 1.0 - (p.radius / p.max);
                
                abilityCtx.lineWidth = 2;
                abilityCtx.shadowBlur = 8;
                abilityCtx.strokeStyle = `rgba(255, 183, 0, ${p.alpha})`;
                abilityCtx.beginPath();
                abilityCtx.arc(cx, cy, p.radius, 0, Math.PI * 2);
                abilityCtx.stroke();
            });
            
            pulses = pulses.filter(p => p.radius < p.max);
            
            // Draw small blips (enemies detected)
            if (progress > 0.2 && progress < 0.8) {
                abilityCtx.fillStyle = "#ff3355";
                abilityCtx.beginPath();
                abilityCtx.arc(cx - 40, cy - 20, 6, 0, Math.PI*2);
                abilityCtx.arc(cx + 60, cy + 10, 6, 0, Math.PI*2);
                abilityCtx.fill();
                abilityCtx.fillStyle = "#fff";
                abilityCtx.fillText("HOSTILES TRACKED", cx, cy + 40);
            }
            
            abilityCtx.shadowBlur = 0;
            
        } else if (type === "smoke") {
            // Spawning smoke clouds
            if (particles.length < 40 && Math.random() < 0.3) {
                particles.push({
                    x: cx + (Math.random() - 0.5) * 20,
                    y: cy + (Math.random() - 0.5) * 20,
                    vx: (Math.random() - 0.5) * 1.5,
                    vy: (Math.random() - 0.5) * 1.5,
                    size: 10 + Math.random() * 20,
                    alpha: 0.8
                });
            }
            
            particles.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;
                p.alpha -= 0.005;
                p.size += 0.2;
                
                abilityCtx.fillStyle = `rgba(150, 150, 160, ${p.alpha})`;
                abilityCtx.beginPath();
                abilityCtx.arc(p.x, p.y, p.size, 0, Math.PI*2);
                abilityCtx.fill();
            });
            
            particles = particles.filter(p => p.alpha > 0);
            abilityCtx.fillStyle = "#fff";
            abilityCtx.fillText("SMOKE DEPLOYED", cx, cy + 40);
            
        } else if (type === "dash") {
            // Speed dash visual trail
            dashProgress = (elapsed % 1000) / 1000;
            let currentX = cx - 100 + dashProgress * 200;
            
            // Draw speed trails
            abilityCtx.strokeStyle = "rgba(0, 204, 255, 0.4)";
            abilityCtx.lineWidth = 15;
            abilityCtx.lineCap = "round";
            abilityCtx.beginPath();
            abilityCtx.moveTo(currentX - 50, cy);
            abilityCtx.lineTo(currentX, cy);
            abilityCtx.stroke();
            
            // Draw leading character node
            abilityCtx.fillStyle = "#00ccff";
            abilityCtx.beginPath();
            abilityCtx.arc(currentX, cy, 10, 0, Math.PI*2);
            abilityCtx.fill();
            
            abilityCtx.fillStyle = "#fff";
            abilityCtx.fillText("PRANA DASH IN PROGRESS", cx, cy + 40);
        }

        if (progress < 1.0) {
            abilityAnimId = requestAnimationFrame(drawLoop);
        } else {
            resetAbilityCanvas();
        }
    }
    
    abilityAnimId = requestAnimationFrame(drawLoop);
}

// WEAPON LOCKER & RECOIL SIMULATOR
let targetCanvas, targetCtx;
let isFiring = false;
let fireInterval = null;
let bulletHoles = [];
let sprayIndex = 0;

function initRecoilSimulator() {
    targetCanvas = document.getElementById("target-canvas");
    targetCtx = targetCanvas.getContext("2d");
    
    resetTargetCanvas();

    const wpnButtons = document.querySelectorAll(".wpn-btn");
    wpnButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            wpnButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const wpnKey = btn.getAttribute("data-wpn");
            updateWeaponSpecs(wpnKey);
        });
    });

    const fireTrigger = document.getElementById("btn-fire-trigger");
    fireTrigger.addEventListener("mousedown", startFiring);
    fireTrigger.addEventListener("mouseup", stopFiring);
    fireTrigger.addEventListener("mouseleave", stopFiring);

    // Touch support for mobile browsers
    fireTrigger.addEventListener("touchstart", (e) => {
        e.preventDefault();
        startFiring();
    });
    fireTrigger.addEventListener("touchend", stopFiring);

    document.getElementById("btn-clear-target").addEventListener("click", () => {
        bulletHoles = [];
        resetTargetCanvas();
    });
}

function updateWeaponSpecs(key) {
    const specs = WEAPONS[key];
    document.getElementById("wpn-val-damage").innerText = specs.damage;
    document.getElementById("wpn-val-firerate").innerText = specs.firerate;
    document.getElementById("wpn-val-range").innerText = specs.range;
    
    bulletHoles = [];
    resetTargetCanvas();
}

function resetTargetCanvas() {
    const size = 400;
    targetCanvas.width = size;
    targetCanvas.height = size;
    
    // Draw outer paper target
    targetCtx.fillStyle = "#110f17";
    targetCtx.fillRect(0, 0, size, size);
    
    // Draw scoring rings
    const center = size / 2;
    const ringRadii = [180, 140, 100, 60, 20];
    const ringColors = ["#1e1b29", "#29243a", "#37304e", "#4b4169", "#ff6b00"];
    
    ringRadii.forEach((r, idx) => {
        targetCtx.strokeStyle = "rgba(255, 255, 255, 0.15)";
        targetCtx.lineWidth = 1.5;
        targetCtx.fillStyle = ringColors[idx];
        targetCtx.beginPath();
        targetCtx.arc(center, center, r, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.stroke();
    });

    // Crosshairs lines
    targetCtx.strokeStyle = "rgba(255, 255, 255, 0.05)";
    targetCtx.beginPath();
    targetCtx.moveTo(0, center);
    targetCtx.lineTo(size, center);
    targetCtx.moveTo(center, 0);
    targetCtx.lineTo(center, size);
    targetCtx.stroke();
    
    // Draw existing bullet holes
    bulletHoles.forEach(hole => {
        targetCtx.fillStyle = "#ffaa00";
        targetCtx.shadowBlur = 6;
        targetCtx.shadowColor = "#ffaa00";
        targetCtx.beginPath();
        targetCtx.arc(hole.x, hole.y, 4, 0, Math.PI * 2);
        targetCtx.fill();
        
        // Dark lead center
        targetCtx.shadowBlur = 0;
        targetCtx.fillStyle = "#1e1b29";
        targetCtx.beginPath();
        targetCtx.arc(hole.x, hole.y, 1.5, 0, Math.PI * 2);
        targetCtx.fill();
    });
}

function startFiring() {
    if (isFiring) return;
    isFiring = true;
    sprayIndex = 0;
    
    const activeWpnKey = document.querySelector(".wpn-btn.active").getAttribute("data-wpn");
    const specs = WEAPONS[activeWpnKey];
    
    fireInterval = setInterval(() => {
        simulateBullet(specs);
    }, specs.fireDelay);
}

function stopFiring() {
    if (!isFiring) return;
    isFiring = false;
    clearInterval(fireInterval);
}

function simulateBullet(specs) {
    const center = targetCanvas.width / 2;
    
    // Read attachment multipliers
    const muzzle = document.getElementById("select-muzzle").value;
    const grip = document.getElementById("select-grip").value;
    const stock = document.getElementById("select-stock").value;
    
    let recoilModX = 1.0;
    let recoilModY = 1.0;
    
    if (muzzle === "compensator") {
        recoilModX *= 0.75;
        recoilModY *= 0.75;
    }
    if (grip === "vertical") recoilModY *= 0.8;
    if (grip === "angled") recoilModX *= 0.85;
    if (stock === "tactical") {
        recoilModX *= 0.9;
        recoilModY *= 0.9;
    }

    // Climb recoil values sequentially
    sprayIndex++;
    let recoilClimbY = Math.min(sprayIndex * specs.recoilY * 0.45 * recoilModY, 150);
    let swayX = Math.sin(sprayIndex * 0.8) * specs.recoilX * 1.5 * recoilModX;
    
    // Add random scatter spread
    let scatter = (Math.random() - 0.5) * specs.spread * 4;
    
    let targetX = center + swayX + scatter;
    let targetY = center - recoilClimbY + (Math.random() - 0.5) * specs.spread * 2;
    
    // Constrain inside target limits
    targetX = Math.max(10, Math.min(390, targetX));
    targetY = Math.max(10, Math.min(390, targetY));
    
    bulletHoles.push({ x: targetX, y: targetY });
    resetTargetCanvas();
}

// AGNI CHAKRA MAP SIMULATOR
let chakraCanvas, chakraCtx;

function initChakraSimulator() {
    chakraCanvas = document.getElementById("chakra-map-canvas");
    chakraCtx = chakraCanvas.getContext("2d");

    const slider = document.getElementById("chakra-phase-slider");
    slider.addEventListener("input", (e) => {
        const val = parseInt(e.target.value);
        document.getElementById("lbl-current-phase").innerText = val;
        drawChakraMap(val);
    });

    drawChakraMap(1);
}

function drawChakraMap(phase) {
    const size = 350;
    chakraCanvas.width = size;
    chakraCanvas.height = size;
    const center = size / 2;
    
    // Clear and draw desert background color
    chakraCtx.fillStyle = "#1e1712";
    chakraCtx.fillRect(0, 0, size, size);

    // Dynamic map markings (simulated dunes/hills)
    chakraCtx.strokeStyle = "#30241b";
    chakraCtx.lineWidth = 1;
    for(let i=0; i<8; i++) {
        chakraCtx.beginPath();
        chakraCtx.arc(center - 50, center + 40, 40 * i, 0, Math.PI*2);
        chakraCtx.stroke();
    }

    // Draw active structures / POIs
    chakraCtx.fillStyle = "rgba(255, 255, 255, 0.1)";
    chakraCtx.font = "9px Space Grotesk";
    chakraCtx.fillText("Mehrangarh Fort", center - 40, center - 60);
    chakraCtx.fillText("Oasis Outpost", center + 20, center + 30);

    const config = CHAKRA_PHASES[phase];
    
    // Calculate mapping: safe diameter (1200 max) maps to canvas radii
    let maxDiameter = 1400; // scale
    let outerRadius = (config.diameter / maxDiameter) * (size / 2) * 1.1;
    let safeRadius = outerRadius * 0.65; // next phase preview

    // 1. Draw outer combustion danger zone (Agni Chakra fire wall)
    let fireGrad = chakraCtx.createRadialGradient(center, center, safeRadius, center, center, size * 0.9);
    fireGrad.addColorStop(0, "rgba(255, 107, 0, 0.0)");
    fireGrad.addColorStop(0.1, "rgba(255, 107, 0, 0.35)");
    fireGrad.addColorStop(0.3, "rgba(255, 51, 0, 0.6)");
    fireGrad.addColorStop(1.0, "rgba(50, 0, 0, 0.95)");
    
    chakraCtx.fillStyle = fireGrad;
    chakraCtx.beginPath();
    chakraCtx.arc(center, center, size, 0, Math.PI*2);
    chakraCtx.arc(center, center, outerRadius, 0, Math.PI*2, true); // hole
    chakraCtx.fill();

    // 2. Draw border ring
    chakraCtx.strokeStyle = "#ff6b00";
    chakraCtx.lineWidth = 3;
    chakraCtx.shadowBlur = 10;
    chakraCtx.shadowColor = "#ff6b00";
    chakraCtx.beginPath();
    chakraCtx.arc(center, center, outerRadius, 0, Math.PI*2);
    chakraCtx.stroke();
    
    // 3. Draw safe zone circle preview (Green ring)
    chakraCtx.shadowBlur = 0;
    chakraCtx.strokeStyle = "#00e575";
    chakraCtx.lineWidth = 1.5;
    chakraCtx.setLineDash([4, 4]);
    chakraCtx.beginPath();
    chakraCtx.arc(center - 10, center + 10, safeRadius, 0, Math.PI*2);
    chakraCtx.stroke();
    chakraCtx.setLineDash([]); // clear dash

    // Trigger heat wave animation effect overlay
    const overlay = document.getElementById("heat-ripple-overlay");
    overlay.className = "heat-ripple active";

    // Update Text Data
    document.getElementById("chakra-val-diameter").innerText = `${config.diameter} meters`;
    document.getElementById("chakra-val-wait").innerText = `${config.wait} seconds`;
    document.getElementById("chakra-val-shrink").innerText = `${config.shrink} seconds`;
    document.getElementById("chakra-val-damage").innerText = `${config.damage}% HP / sec`;
    document.getElementById("chakra-val-armor").innerText = `${config.armor}% Decay / sec`;
    document.getElementById("chakra-desc").innerText = config.desc;
}

// FINANCIAL CALCULATOR
function initFinanceCalculator() {
    const inputMau = document.getElementById("input-mau");
    const inputConversion = document.getElementById("input-conversion");
    const inputArpu = document.getElementById("input-arpu");

    const updateCalc = () => {
        let mau = parseInt(inputMau.value);
        let conv = parseFloat(inputConversion.value) / 100;
        let arpu = parseFloat(inputArpu.value);

        // Format slider numbers
        document.getElementById("lbl-mau-val").innerText = mau.toLocaleString();
        document.getElementById("lbl-conversion-val").innerText = `${(conv * 100).toFixed(1)}%`;
        document.getElementById("lbl-arpu-val").innerText = `₹${arpu}`;

        // MATH
        let annualRevenue = mau * conv * arpu;
        let opCosts = annualRevenue * 0.3; // 30% standard hosting, server bandwidth and processing
        let netProfit = annualRevenue - opCosts;

        // Render Values
        document.getElementById("calc-gross-revenue").innerText = `₹${Math.round(annualRevenue).toLocaleString()}`;
        document.getElementById("calc-op-costs").innerText = `₹${Math.round(opCosts).toLocaleString()}`;
        document.getElementById("calc-net-profit").innerText = `₹${Math.round(netProfit).toLocaleString()}`;

        // Scale animated charts bars based on current values
        updateChartBars(annualRevenue, netProfit);
    };

    inputMau.addEventListener("input", updateCalc);
    inputConversion.addEventListener("input", updateCalc);
    inputArpu.addEventListener("input", updateCalc);

    updateCalc();
}

function updateChartBars(rev, profit) {
    // Max baseline represents Year 3 projections from the bible (9,600,000,000 rupees)
    const maxBaseline = 10000000000;
    
    // Scaled calculations for Year 1, Year 2, and Year 3
    let y1Height = Math.max(10, Math.min(100, (rev / maxBaseline) * 100));
    let y1Profit = Math.max(5, Math.min(100, (profit / maxBaseline) * 100));

    // Multipliers for Year 2 and Year 3 projections (Y2 is approx 3.2x Y1, Y3 is approx 8.8x Y1)
    let y2Height = Math.max(20, Math.min(100, (rev * 3.2 / maxBaseline) * 100));
    let y2Profit = Math.max(10, Math.min(100, (profit * 3.2 / maxBaseline) * 100));

    let y3Height = Math.max(30, Math.min(100, (rev * 8.8 / maxBaseline) * 100));
    let y3Profit = Math.max(15, Math.min(100, (profit * 8.8 / maxBaseline) * 100));

    document.getElementById("bar-y1-rev").style.height = `${y1Height}%`;
    document.getElementById("bar-y1-prof").style.height = `${y1Profit}%`;

    document.getElementById("bar-y2-rev").style.height = `${y2Height}%`;
    document.getElementById("bar-y2-prof").style.height = `${y2Profit}%`;

    document.getElementById("bar-y3-rev").style.height = `${y3Height}%`;
    document.getElementById("bar-y3-prof").style.height = `${y3Profit}%`;
}
