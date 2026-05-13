// =========================
// FISCHGAMING SCRIPT
// =========================

// HEADER FIX + TYPEWRITER
const title = document.getElementById("title");
const titleText = document.getElementById("titleText");

let typing = false;

function typeWriter(text) {
  if (typing) return;

  typing = true;
  titleText.textContent = "";

  let i = 0;

  const interval = setInterval(() => {
    titleText.textContent += text.charAt(i);
    i++;

    if (i >= text.length) {
      clearInterval(interval);
      typing = false;
    }
  }, 80);
}

title.addEventListener("mouseenter", () => {
  typeWriter("Mika Hub Balright");
});

title.addEventListener("mouseleave", () => {
  titleText.textContent = "Hallo Mika";
  typing = false;
});

// =========================
// SETTINGS
// =========================

const colorPicker = document.getElementById("favcolor");
const textColorPicker = document.getElementById("textcolor");

colorPicker.addEventListener("input", () => {
  document.body.style.backgroundColor = colorPicker.value;
});

textColorPicker.addEventListener("input", () => {
  document.body.style.color = textColorPicker.value;
});

function toggleSettings() {
  const gear = document.querySelector(".settings");
  const menu = document.getElementById("settingsMenu");

  gear.classList.add("spin");
  menu.classList.toggle("show");

  setTimeout(() => {
    gear.classList.remove("spin");
  }, 400);
}

// =========================
// BALRIGHT BUTTON
// =========================

const balrightBtn = document.getElementById("balrightBtn");

if (balrightBtn) {
  balrightBtn.addEventListener("click", () => {
    alert("BALRIGHT 🗣️🔥");
    document.body.style.transform = "rotate(1deg)";

    setTimeout(() => {
      document.body.style.transform = "rotate(0deg)";
    }, 200);
  });
}

// =========================
// SPEED MODE
// =========================

const speedBtn = document.getElementById("speedBtn");

if (speedBtn) {
  speedBtn.addEventListener("click", () => {
    document.body.style.transition = "0.05s";

    let active = true;

    const colors = [
      "red",
      "blue",
      "lime",
      "purple",
      "orange",
      "black",
      "pink"
    ];

    const interval = setInterval(() => {
      const random =
        colors[Math.floor(Math.random() * colors.length)];

      document.body.style.background = random;
    }, 100);

    setTimeout(() => {
      clearInterval(interval);
      document.body.style.background = "purple";
      active = false;
    }, 3000);
  });
}

// =========================
// TROLL INPUT
// =========================

const trollInput = document.getElementById("trollInput");

if (trollInput) {
  trollInput.addEventListener("input", () => {
    const value = trollInput.value.toLowerCase();

    if (value.includes("jynxzi")) {
      alert("BALRIGHT");
    }

    if (value.includes("speed")) {
      document.body.style.zoom = "110%";

      setTimeout(() => {
        document.body.style.zoom = "100%";
      }, 500);
    }

    if (value.includes("67")) {
      alert("67 detected 🚨");
    }
  });
}

// =========================
// FAKE UPDATE BUTTON
// =========================

const updateBtn = document.getElementById("updateBtn");

if (updateBtn) {
  updateBtn.addEventListener("click", () => {
    updateBtn.textContent = "Installing Fischware...";

    setTimeout(() => {
      updateBtn.textContent = "Virus installed successfully ✅";
    }, 2500);
  });
}

// =========================
// RANDOM MEME TEXT
// =========================

const memeTexts = [
  "BALRIGHT",
  "IShowSpeed detected",
  "Fischware running...",
  "Jynxzi rage incoming",
  "Herr Neugier online",
  "goon protocol active",
  "Mika Hub loading..."
];

const randomText = document.getElementById("randomText");

if (randomText) {
  setInterval(() => {
    const random =
      memeTexts[Math.floor(Math.random() * memeTexts.length)];

    randomText.textContent = random;
  }, 2000);
}

// =========================
// SHAKE IMAGE ON CLICK
// =========================

const speedImage = document.querySelector(".speed");

if (speedImage) {
  speedImage.addEventListener("click", () => {
    speedImage.style.transform =
      "translate(-50%, -50%) scale(1.3) rotate(10deg)";

    setTimeout(() => {
      speedImage.style.transform =
        "translate(-50%, -50%) scale(1)";
    }, 300);
  });
}

// =========================
// CONSOLE TROLL
// =========================

console.log("BALRIGHT");
console.log("Fischgaming loaded successfully");
console.log("Jynxzi malware enabled");
console.log("Speed detected");