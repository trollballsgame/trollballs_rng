let luck = 1;
let shards = 0;
let suremode = false;

const characters = [
    { name: "blowerguy", chance: 1/2, shards: 1, color: "#00ff00", font: "Comic Sans MS", desc: "Carries a leaf blower everywhere. Even indoors. Especially indoors." },
    { name: "otto", chance: 1/4, shards: 2, color: "#ff0000", font: "Impact", desc: "Speaks in dramatic one-word sentences. Always serious. Always red." },
    { name: "john", chance: 1/5, shards: 2, color: "#000000", font: "Times New Roman", desc: "Just John. No more, no less." },
    { name: "loopy", chance: 1/6, shards: 3, color: "#0000ff", font: "Pacifico", desc: "Runs in circles until dizzy. Still insists it's a straight line." },
    { name: "xo", chance: 1/7, shards: 3, color: "#ffff00", font: "Bangers", desc: "i forgot what to put here :)" },
    { name: "goban", chance: 1/8, shards: 4, color: "#ffa500", font: "Oswald", desc: "Master of board games and awkward silence." },
    { name: "guardianΣ", chance: 1/10, shards: 4, color: "#808080", font: "Cinzel", desc: "Defends ancient secrets. Will also defend your lunch." },
    { name: "stat1k", chance: 1/12, shards: 5, color: "#800080", font: "Share Tech Mono", desc: "Buzzes when you get too close. Loves sweaters." },
    { name: "bloodington", chance: 1/15, shards: 6, color: "#8b0000", font: "Old English Text MT", desc: "Wears a cape. Won't say why." },
    { name: "jason", chance: 1/18, shards: 7, color: "#ff6347", font: "Jersey 10 Charted", desc: "[redacted]." },
    { name: "glitch", chance: 1/20, shards: 8, color: "#ff00ff", font: "Press Start 2P", desc: "Pixelates when nervous. Sometimes speaks in binary." },
    { name: "nate", chance: 1/25, shards: 10, color: "#00ffff", font: "Courier New", desc: "connors brothr, he forgot him and connor bacame evil" },
    { name: "connor", chance: 1/35, shards: 12, color: "#0030f3", font: "Raleway", desc: "Thinks he's the main character. Might be right." },
    { name: "flitchy", chance: 1/45, shards: 17, color: "#ffffff", font: "Architects Daughter", desc: "Constantly twitching. Swears it's just excitement." },
    { name: "death", chance: 1/60, shards: 25, color: "#444444", font: "Creepster", desc: "Surprisingly friendly. Loves baking." },
    { name: "darnel", chance: 1/75, shards: 30, color: "#ff8c00", font: "Lobster", desc: "jasons good friend" },
    { name: "turtlezilla", chance: 1/100, shards: 40, color: "#008080", font: "Freckle Face", desc: "Slow but unstoppable. Also really into origami." },
    { name: "mr mario", chance: 1/150, shards: 55, color: "#ff4500", font: "Super Mario Bros", desc: "Definitely not that plumber. Legally distinct." },
    { name: "angru", chance: 1/200, shards: 70, color: "#228b22", font: "Anton", desc: "Small. Green. Very mad about it." },
    { name: "elmo", chance: 1/275, shards: 100, color: "#00ff7f", font: "Baloo", desc: "Not that Elmo. Won't stop laughing though." },
    { name: "bot", chance: 1/300, shards: 143, color: "#0298a3", font: "Roboto Mono", desc: "j***n r*****r is bots favorite" },
    { name: "invisible", chance: 1/325, shards: 153, color: "#d2691e", font: "Nanum Gothic", desc: "You can't see them. Or maybe they're just hiding." },
    { name: "frowned", chance: 1/500, shards: 250, color: "#8b4513", font: "Special Elite", desc: "Hasn't smiled since 2003." },
    { name: "connor: robot coat", chance: 1/750, shards: 350, color: "#00008b", font: "Orbitron", desc: "cmon man i cant afford tech jacket" },
    { name: "mr mario: angry", chance: 1/775, shards: 375, color: "#b80202", font: "Super Mario Bros", desc: "Same plumber. Less chill." },
    { name: "darkness", chance: 1/799, shards: 399, color: "#000000", font: "Nosifer", desc: "They *are* the night. They also make great coffee." },
    { name: "jason: hockey", chance: 1/855, shards: 450, color: "#ff8c00", font: "Jersey 10 Charted", desc: "Never misses a Friday." },
    { name: "guardianΣ: awakened", chance: 1/900, shards: 500, color: "#c0c0c0", font: "Cinzel Decorative", desc: "Now awake. Still guarding lunch." },
    { name: "pbby glitch", chance: 1/950, shards: 575, color: "#a020f0", font: "VT323", desc: "Corrupted… but adorable." },
    { name: "archa", chance: 1/1000, shards: 650, color: "#add8e6", font: "Philosopher", desc: "Old soul. Keeps quoting philosophers badly." },
    { name: "corrupter", chance: 1/1200, shards: 800, color: "#111133", font: "Black Ops One", desc: "Breaks things just by looking at them." },
    { name: "jsonlang", chance: 1/1500, shards: 1000, color: "#333333", font: "Fira Code", desc: "Speaks entirely in curly brackets." },
    { name: "crl (corrupted loopy)", chance: 1/1750, shards: 1200, color: "#990000", font: "Fascinate Inline", desc: "Mysterious acronym. No one knows what it means... oh wait its right there" },
    { name: "abomination", chance: 1/2000, shards: 1500, color: "#550055", font: "UnifrakturCook", desc: "Even they don't know what they are." },
    { name: "jason: creator", chance: 1/2500, shards: 2000, color: "#ffd700", font: "Playfair Display SC", desc: "Made it all. Regrets most of it." },
    { name: "darnel: corruption" , chance: 1/3000, shards: 2500, color: "#ff4500", font: "Lobster Two", desc: "-= 25..." },
    { name: "beamis", chance: 1/3500, shards: 3000, color: "#f0e68c", font: "Satisfy", desc: "Shines bright, but not very useful as a flashlight." },
    { name: "error", chance: 1/4040, shards: 4040, color: "#ff1493", font: "Press Start 2P", desc: "404 not found... but found here" },
    { name: "ewjjr", chance: 1/4500, shards: 4444, color: "#8b0000", font: "Georgia", desc: "edwards second son." },
    { name: "drake", chance: 1/4800, shards: 4500, color: "#ff6347", font: "Dancing Script", desc: "not the rapper" },
    { name: "dr soap", chance: 1/5000, shards: 5000, color: "#00bfff", font: "Permanent Marker", desc: "Cleans up messes. Also cleans up your browser history." },
    { name: "blue guy", chance: 1/5555, shards: 5555, color: "#0000ff", font: "Comic Neue", desc: "Just a guy. Blue. Likes to keep it simple." },
    { name: "inki", chance: 1/6000, shards: 6000, color: "#00008b", font: "Indie Flower", desc: "Ink everywhere. Still can't write a decent poem." },
    { name: "tempy", chance: 1/6500, shards: 6500, color: "#ff4500", font: "Quicksand", desc: "Always changing. Never settles down." },
    { name: "admy", chance: 1/7000, shards: 7000, color: "#ff69b4", font: "Dancing Script", desc: "Always advertising something. Mostly themselves." },
    { name: "lifey", chance: 1/7200, shards: 7200, color: "#32cd32", font: "Lobster", desc: "Lives life to the fullest. Also lives in a tree." },
    { name: "neot", chance: 1/7300, shards: 7300, color: "#ff8c00", font: "Raleway Dots", desc: "New to the scene. Still figuring things out." },
    { name: "builders", chance: 1/7400, shards: 7400, color: "#ffa500", font: "Architects Daughter", desc: "Builds things. Breaks them too." },
    { name: "officer gear", chance: 1/7450, shards: 7450, color: "#4682b4", font: "Roboto", desc: "Always on duty. Always ready to gear up." },
    { name: "wasto", chance: 1/7475, shards: 7475, color: "#d2b48c", font: "Ubuntu Mono", desc: "Wanders around aimlessly. Still finds treasure." },
    { name: "idly", chance: 1/7490, shards: 7490, color: "#ff6347", font: "Pacifico", desc: "Idly waiting for something to happen. Usually does." },
    { name: "miniry", chance: 1/7499, shards: 7495, color: "#ff1493", font: "Fredericka the Great", desc: "Miniature version of something. Still packs a punch." },
    { name: "alert", chance: 1/7500, shards: 7500, color: "#ff4500", font: "Press Start 2P", desc: "Always on high alert. Never misses a thing." },
    { name: "time bot", chance: 1/7800, shards: 7500, color: "#8a2be2", font: "Orbitron", desc: "Knows when you're sleeping. Knows when you're awake." },
    { name: "yin yang", chance: 1/7878, shards: 8000, color: "#000000", font: "Cinzel", desc: "Balances everything. Even your lunch." },
    { name: "rick", chance: 1/7900, shards: 8000, color: "#7fff00", font: "Permanent Marker", desc: "Not that Rick. Still has a portal gun though." },
    { name: "mr bounty", chance: 1/7950, shards: 8000, color: "#ff8c00", font: "Bangers", desc: "Always chasing something. Usually a bounty." },
    { name: "wave", chance: 1/7975, shards: 8000, color: "#1e90ff", font: "Pacifico", desc: "Rides the waves of life. Also surfs on weekends." },
    { name: "brownhat", chance: 1/8000, shards: 8000, color: "#8b4513", font: "Cinzel Decorative", desc: "Wears a brown hat. That's it. That's the joke." },
    { name: "unknown", chance: 1/8500, shards: 9000, color: "#696969", font: "Courier New", desc: "Unknown entity. Probably just a shadow." },
    { name: "red", chance: 1/9000, shards: 9500, color: "#ff0000", font: "Arial", desc: "not from trollballs from stl(that other team)" }, 
    { name: "🀆", chance: 1/9420, shards: 9999, color: "#ff4500", font: "Arial Unicode MS", desc: "A mysterious symbol. No one knows what it means." },
    { name: "XO: prime", chance: 1/9500, shards: 10000, color: "#ff1493", font: "Bangers", desc: "The original XO. Still confused about everything." },
    { name: "jason: shardscourge", chance: 1/10000, shards: 10000, color: "#8b0000", font: "Jersey 10 Charted", desc: "The scourge of all shards. Will take them all." },
    { name: "emperor loopy", chance: 1/11000, shards: 10000, color: "#800080", font: "Jersey 10 Charted", desc: "attack." },
    { name: "edward william james", chance: 1/12000, shards: 11111, color: "#0000ff", font: "Georgia", desc: "created it all." }
];
function gebqs(selector) {
    return document.querySelector(selector);
}

const result = gebqs("#result");
const secretmessage = gebqs("#secretmessage");

function roll() {
    let rng = Math.random();
    let adjustedRNG = rng / luck;

    // Go from rarest to most common
    for (let i = characters.length - 1; i >= 0; i--) {
        let char = characters[i];
        if (adjustedRNG < char.chance) {
            return char;
        }
    }

    // Default to most common if none matched (should never happen)
    return characters[0];
}


function updatetext() {
    document.getElementById("luckdisplay").innerText = `Luck: ${luck}x`;
    document.getElementById("sharddisplay").innerText = `Shards: ${shards}`;
    document.getElementById("suremode").innerText = `Sure: ${suremode}`;
}

function displayresult() {
    let rolled = roll();
    let chance = suremode === false ? ` 1 / ${Math.floor(1 / rolled.chance)}` : rolled.chance + "%"; 

    secretmessage.innerHTML = "";

    result.innerHTML = `
        <h2 style="color: ${rolled.color}; font-family: ${rolled.font};">
            You rolled ${rolled.name} with a chance of ${chance}, earned ${rolled.shards} shards
        </h2>
        <p style="color: ${rolled.color}; font-family: ${rolled.font};">${rolled.desc}</p>
    `;

    shards += rolled.shards;
    let charname = rolled.name.toLowerCase();

    if (charname === "jason: creator") {
        secretmessage.innerHTML = `
            <h2 style="color: ${rolled.color}; font-family: ${rolled.font};">'you wont escape.' - ◊</h2>
        `;
    }

    if (charname === "error") {
        secretmessage.innerHTML = `
            <img src="errortexture.png" style="width: 50px; height: 50px;">
            <p>'this isnt the end' - ◊</p>
        `;
    }

    if (charname === "jason: shardscourge") {
        secretmessage.innerHTML = `
            <img src="shard.webp" width="50px" height="50px">
        `;
    }

    if (charname === "edward william james") {
        secretmessage.innerHTML = `
            <h2 style="color: ${rolled.color}; text-shadow: 3px 3px 5px cyan, -3px -3px 5px red, -3px 3px 5px lime, 3px -3px 5px yellow;">
                only person stronger than ◊, he made <strong>trollballs</strong> itself
            </h2>
        `;
    }

    if (charname === "🀆") {
        secretmessage.innerHTML = `
            <h2 style="color: ${rolled.color}; font-family: ${rolled.font};">🁢⦿▶︎⌘␦</h2>
        `;
    }
    
    updatetext();
}

function buy (cost, luckAmount) {
    if (shards >= cost) {
        shards -= cost;
        luck += luckAmount;
    } else {
        alert(`needed shards ${cost}, you have ${shards}`);
    }
    updatetext();
}

function togglebuttons () {
    const buttons = document.querySelectorAll(".button");
    const togglebutton = gebqs("#togglebutton");
    buttons.forEach(button => {
        if (button.style.display === "none") {
            button.style.display = "inline-block";
            togglebutton.innerText = "Hide Buttons";
        } else {
            button.style.display = "none";
            togglebutton.innerText = "Show Buttons";
        }
    });
}

function openurl (url) {
    window.open(url, "_blank");
}

function togglesm () {
    suremode = !suremode;
    updatetext()
}

updatetext()