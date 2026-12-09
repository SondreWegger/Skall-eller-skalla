"use strict";

const cartonImage = document.querySelector("#eggcarton-image");
const cartonWrap = document.querySelector("#eggcarton-wrap");
const eggTargets = document.querySelector("#egg-targets");

const eggs = [
  { id: 1, x: 145, y: 411, width: 240, height: 240, headImage: "Bilder/Hoder/Dan 1.png", headLeft: 14 },
  { id: 2, x: 362, y: 466, width: 265, height: 250, headImage: "Bilder/Hoder/Dan 2.png", headLeft: 4 },
  { id: 3, x: 574, y: 532, width: 280, height: 220, headImage: "Bilder/Hoder/Gudmund.png", headLeft: 4 },
  { id: 4, x: 790, y: 584, width: 280, height: 240, headImage: "Bilder/Hoder/Marius.png", headLeft: 7 },
  { id: 5, x: 1046, y: 632, width: 260, height: 250, headImage: "Bilder/Hoder/Nils.png", headLeft: 1 },
];

function createEggTarget(egg) {
  const button = document.createElement("button");
  button.className = "egg-target";
  button.type = "button";
  button.dataset.eggId = String(egg.id);
  button.dataset.state = "closed";
  if (egg.headImage) button.dataset.revealable = "true";
  button.setAttribute("aria-label", `Klekk egg ${egg.id}`);
  button.setAttribute("aria-pressed", "false");

  const hatch = document.createElement("span");
  hatch.className = "egg-hatch";
  hatch.setAttribute("aria-hidden", "true");

  const openedEgg = document.createElement("span");
  openedEgg.className = "egg-opened-image";
  hatch.append(openedEgg);

  if (egg.headImage) {
    const headWindow = document.createElement("span");
    headWindow.className = "egg-head-window";
    headWindow.style.setProperty("--head-left", `${egg.headLeft}%`);

    const headImage = document.createElement("img");
    headImage.className = "egg-head-image";
    headImage.src = egg.headImage;
    headImage.alt = "";
    headImage.draggable = false;
    headWindow.append(headImage);
    hatch.append(headWindow);
  }

  button.append(hatch);

  button.addEventListener("click", () => {
    if (button.dataset.state === "closed") {
      button.dataset.state = "hatched";
      button.setAttribute("aria-pressed", "true");
      button.setAttribute(
        "aria-label",
        egg.headImage ? "Klikk igjen for å vise hele ansiktet" : `Egg ${egg.id} klekket`,
      );
      return;
    }

    if (button.dataset.state === "hatched" && egg.headImage) {
      button.dataset.state = "revealed";
      button.setAttribute("aria-label", "Hele ansiktet er synlig");
    }
  });

  eggTargets.append(button);
  return { button, openedEgg };
}

const targets = eggs.map(createEggTarget);

function positionEggTargets() {
  if (!cartonImage.naturalWidth || !cartonImage.naturalHeight) return;

  const imageRect = cartonImage.getBoundingClientRect();
  const wrapRect = cartonWrap.getBoundingClientRect();
  const scaleX = imageRect.width / cartonImage.naturalWidth;
  const scaleY = imageRect.height / cartonImage.naturalHeight;

  eggs.forEach((egg, index) => {
    const { button, openedEgg } = targets[index];

    button.style.left = `${imageRect.left - wrapRect.left + egg.x * scaleX}px`;
    button.style.top = `${imageRect.top - wrapRect.top + egg.y * scaleY}px`;
    button.style.width = `${egg.width * scaleX}px`;
    button.style.height = `${egg.height * scaleY}px`;
    button.style.zIndex = String(index + 1);
    openedEgg.style.setProperty("--reference-size", `${imageRect.width}px ${imageRect.height}px`);
    openedEgg.style.setProperty(
      "--reference-position",
      `${(9 - egg.x) * scaleX}px ${(-6 - egg.y) * scaleY}px`,
    );
  });
}

if (cartonImage.complete && cartonImage.naturalWidth) {
  positionEggTargets();
} else {
  cartonImage.addEventListener("load", positionEggTargets, { once: true });
}

window.addEventListener("resize", positionEggTargets);
