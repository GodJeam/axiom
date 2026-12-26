import { addIcon, setIcon } from "obsidian";

export const AXIOMA_ICON_ID = "axioma-logo";

// Official Axioma monochrome plugin mark (Obsidian 100x100 canvas, adapts to theme via currentColor)
export const AXIOMA_ICON_SVG =
  '<polygon points="11.89,70.00 11.89,26.00 50.00,4.00 88.11,26.00 88.11,70.00 76.85,63.50 76.85,32.50 50.00,17.00 23.15,32.50 23.15,63.50" fill="currentColor"/>' +
  '<rect x="47.8" y="28" width="4.4" height="51" fill="currentColor"/>' +
  '<polygon points="43,33 50,23 57,33" fill="currentColor"/>' +
  '<rect x="19" y="74" width="60" height="6.5" fill="currentColor"/>' +
  '<polygon points="75,68 89,77.25 75,86.5" fill="currentColor"/>' +
  '<polygon points="25.12,90.00 26.28,84.50 27.53,78.95 28.79,73.75 30.04,68.90 31.30,64.39 32.57,60.22 33.84,56.40 35.13,52.90 36.43,49.74 37.75,46.89 39.11,44.36 40.53,42.14 42.04,40.20 43.68,38.56 45.54,37.24 47.66,36.33 50.00,36.00 52.34,36.33 54.46,37.24 56.32,38.56 57.96,40.20 59.47,42.14 60.89,44.36 62.25,46.89 63.57,49.74 64.87,52.90 66.16,56.40 67.43,60.22 68.70,64.39 69.96,68.90 71.21,73.75 72.47,78.95 73.72,84.50 74.88,90.00 66.71,90.00 65.90,86.20 64.68,80.77 63.45,75.69 62.23,70.98 61.02,66.63 59.81,62.65 58.60,59.03 57.41,55.80 56.24,52.94 55.09,50.47 53.97,48.39 52.91,46.72 51.94,45.47 51.11,44.63 50.49,44.18 50.14,44.02 50.00,44.00 49.86,44.02 49.51,44.18 48.89,44.63 48.06,45.47 47.09,46.72 46.03,48.39 44.91,50.47 43.76,52.94 42.59,55.80 41.40,59.03 40.19,62.65 38.98,66.63 37.77,70.98 36.55,75.69 35.32,80.77 34.10,86.20 33.29,90.00" fill="currentColor"/>';

const AXIOMA_CURVE_POINTS =
  "134.15,446.00 134.86,442.68 139.31,422.80 143.76,403.75 148.21,385.52 152.68,368.12 157.14,351.54 161.62,335.78 166.11,320.84 170.61,306.72 175.12,293.41 179.66,280.90 184.21,269.19 188.80,258.28 193.43,248.15 198.11,238.80 202.87,230.21 207.71,222.38 212.69,215.28 217.84,208.91 223.23,203.27 228.95,198.39 235.07,194.32 241.65,191.19 248.69,189.19 256.00,188.50 263.31,189.19 270.35,191.19 276.93,194.32 283.05,198.39 288.77,203.27 294.16,208.91 299.31,215.28 304.29,222.38 309.13,230.21 313.89,238.80 318.57,248.15 323.20,258.28 327.79,269.19 332.34,280.90 336.88,293.41 341.39,306.72 345.89,320.84 350.38,335.78 354.86,351.54 359.32,368.12 363.79,385.52 368.24,403.75 372.69,422.80 377.14,442.68 377.85,446.00 346.12,446.00 342.47,429.71 338.09,410.95 333.71,393.04 329.34,376.00 324.98,359.80 320.62,344.47 316.27,330.00 311.94,316.39 307.62,303.66 303.32,291.80 299.05,280.81 294.80,270.72 290.60,261.52 286.45,253.23 282.37,245.85 278.38,239.40 274.52,233.89 270.84,229.34 267.40,225.73 264.28,223.06 261.57,221.24 259.32,220.17 257.52,219.65 256.00,219.50 254.48,219.65 252.68,220.17 250.43,221.24 247.72,223.06 244.60,225.73 241.16,229.34 237.48,233.89 233.62,239.40 229.63,245.85 225.55,253.23 221.40,261.52 217.20,270.72 212.95,280.81 208.68,291.80 204.38,303.66 200.06,316.39 195.73,330.00 191.38,344.47 187.02,359.80 182.66,376.00 178.29,393.04 173.91,410.95 169.53,429.71 165.88,446.00";

const AXIOMA_AREA_POINTS =
  "164.58,384.00 170.30,362.20 176.01,341.81 181.72,322.83 187.44,305.25 193.15,289.08 198.86,274.31 204.58,260.95 210.29,249.00 216.00,238.45 221.72,229.31 227.43,221.58 233.15,215.25 238.86,210.33 244.57,206.81 250.29,204.70 256.00,204.00 261.71,204.70 267.43,206.81 273.14,210.33 278.85,215.25 284.57,221.58 290.28,229.31 296.00,238.45 301.71,249.00 307.42,260.95 313.14,274.31 318.85,289.08 324.56,305.25 330.28,322.83 335.99,341.81 341.70,362.20 347.42,384.00 347.42,384.00 164.58,384.00";

let iconRegistered = false;
let svgUid = 0;

/** Register the official Axioma monochrome icon with Obsidian's icon registry. */
export function registerAxiomaIcon(): void {
  if (iconRegistered) return;
  iconRegistered = true;
  addIcon(AXIOMA_ICON_ID, AXIOMA_ICON_SVG);
}

/** Generate the official full-color Axioma SVG with unique per-instance gradient and clipPath IDs. */
export function buildAxiomaColorSvg(): string {
  const uid = ++svgUid;
  const p = `ax-logo-${uid}`;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="none" stroke="none" class="ax-logo-svg">` +
    `<defs>` +
    `<linearGradient id="${p}-tl" gradientUnits="userSpaceOnUse" x1="79" y1="142" x2="256" y2="40"><stop offset="0%" stop-color="#4B6773"/><stop offset="100%" stop-color="#668996"/></linearGradient>` +
    `<linearGradient id="${p}-tr" gradientUnits="userSpaceOnUse" x1="256" y1="40" x2="433" y2="142"><stop offset="0%" stop-color="#587885"/><stop offset="100%" stop-color="#3C545E"/></linearGradient>` +
    `<linearGradient id="${p}-l" gradientUnits="userSpaceOnUse" x1="79" y1="142" x2="79" y2="346"><stop offset="0%" stop-color="#405863"/><stop offset="100%" stop-color="#283942"/></linearGradient>` +
    `<linearGradient id="${p}-r" gradientUnits="userSpaceOnUse" x1="433" y1="142" x2="433" y2="346"><stop offset="0%" stop-color="#31454F"/><stop offset="100%" stop-color="#1D2B32"/></linearGradient>` +
    `<linearGradient id="${p}-curve-l" gradientUnits="userSpaceOnUse" x1="150" y1="446" x2="256" y2="204"><stop offset="0%" stop-color="#148A73"/><stop offset="62%" stop-color="#24BE9F"/><stop offset="100%" stop-color="#72EBD3"/></linearGradient>` +
    `<linearGradient id="${p}-curve-r" gradientUnits="userSpaceOnUse" x1="256" y1="204" x2="362" y2="446"><stop offset="0%" stop-color="#4AD9BC"/><stop offset="55%" stop-color="#199B81"/><stop offset="100%" stop-color="#0E6B59"/></linearGradient>` +
    `<linearGradient id="${p}-area" gradientUnits="userSpaceOnUse" x1="256" y1="204" x2="256" y2="384"><stop offset="0%" stop-color="#22B89A" stop-opacity="0.30"/><stop offset="100%" stop-color="#12806B" stop-opacity="0.04"/></linearGradient>` +
    `<clipPath id="${p}-clip-l"><rect x="0" y="0" width="256" height="512"/></clipPath>` +
    `<clipPath id="${p}-clip-r"><rect x="256" y="0" width="256" height="512"/></clipPath>` +
    `</defs>` +
    `<polygon points="79.33,346.00 79.33,142.00 256.00,40.00 432.67,142.00 432.67,346.00 366.85,308.00 366.85,180.00 256.00,116.00 145.15,180.00 145.15,308.00" fill="#2B3D47"/>` +
    `<polygon points="79.33,346.00 79.33,142.00 131.29,172.00 131.29,316.00" fill="url(#${p}-l)"/>` +
    `<polygon points="79.33,142.00 256.00,40.00 256.00,100.00 131.29,172.00" fill="url(#${p}-tl)"/>` +
    `<polygon points="256.00,40.00 432.67,142.00 380.71,172.00 256.00,100.00" fill="url(#${p}-tr)"/>` +
    `<polygon points="432.67,142.00 432.67,346.00 380.71,316.00 380.71,172.00" fill="url(#${p}-r)"/>` +
    `<polygon points="131.29,316.00 131.29,172.00 145.15,180.00 145.15,308.00" fill="#4A6773"/>` +
    `<polygon points="131.29,172.00 256.00,100.00 256.00,116.00 145.15,180.00" fill="#202F36"/>` +
    `<polygon points="256.00,100.00 380.71,172.00 366.85,180.00 256.00,116.00" fill="#19252B"/>` +
    `<polygon points="380.71,172.00 380.71,316.00 366.85,308.00 366.85,180.00" fill="#38505A"/>` +
    `<polygon points="${AXIOMA_AREA_POINTS}" fill="url(#${p}-area)"/>` +
    `<rect x="251.5" y="158" width="9" height="252" fill="#4E6B78"/>` +
    `<polygon points="241,170 256,142 271,170" fill="#7296A6"/>` +
    `<rect x="244" y="266" width="24" height="4.5" fill="#4E6B78" opacity="0.8"/>` +
    `<rect x="244" y="324" width="24" height="4.5" fill="#4E6B78" opacity="0.8"/>` +
    `<rect x="104" y="376" width="296" height="16" fill="#5D7E8C"/>` +
    `<rect x="104" y="376" width="296" height="7" fill="#84A8B8"/>` +
    `<polygon points="390,362 434,384 390,384" fill="#84A8B8"/>` +
    `<polygon points="390,384 434,384 390,406" fill="#435E6B"/>` +
    `<polygon points="${AXIOMA_CURVE_POINTS}" fill="url(#${p}-curve-l)" clip-path="url(#${p}-clip-l)"/>` +
    `<polygon points="${AXIOMA_CURVE_POINTS}" fill="url(#${p}-curve-r)" clip-path="url(#${p}-clip-r)"/>` +
    `</svg>`
  );
}

/** Render the official full-color Axioma logo via DOMParser, falling back to monochrome icon. */
export function renderAxiomaColorLogo(container: HTMLElement): void {
  if (typeof DOMParser !== "undefined") {
    const doc = new DOMParser().parseFromString(buildAxiomaColorSvg(), "image/svg+xml");
    const root = doc.documentElement;
    if (root && root.tagName.toLowerCase() === "svg" && !doc.querySelector("parsererror")) {
      while (container.firstChild) {
        container.removeChild(container.firstChild);
      }
      container.appendChild(container.ownerDocument.importNode(root, true));
      return;
    }
  }
  setIcon(container, AXIOMA_ICON_ID);
}
