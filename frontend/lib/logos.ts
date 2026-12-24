/** Client logos: every one covers about the same area of the strip, whatever its shape. */
const LOGO_AREA = 9500;
const MAX_WIDTH = 190;
const MAX_HEIGHT = 92;
/** Pixels stored for each CSS pixel, for sharp logos on every screen. */
const DENSITY = 3;
/** The drawing is measured on a copy of at most this size. */
const WORK_SIDE = 1400;
/** Lighter pixels are taken for the white page around the logo. */
const WHITE_LEVEL = 245;

export interface PreparedLogo {
  file: File;
  width: number;
  height: number;
}

interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

export function logoSize(width: number, height: number): { width: number; height: number } {
  const scale = Math.min(Math.sqrt(LOGO_AREA / (width * height)), MAX_WIDTH / width, MAX_HEIGHT / height);
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) };
}

/** Part of an RGBA picture that is not white; null when there is none. */
export function drawnArea(pixels: Uint8ClampedArray, width: number, height: number): Box | null {
  let [left, top, right, bottom] = [width, height, -1, -1];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      if (Math.min(pixels[i], pixels[i + 1], pixels[i + 2]) >= WHITE_LEVEL) continue;
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = y;
    }
  }
  return right < 0 ? null : { x: left, y: top, width: right - left + 1, height: bottom - top + 1 };
}

/** White canvas, like the strip, on which `draw` paints. */
function paint(width: number, height: number, draw: (context: CanvasRenderingContext2D) => void): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Ce navigateur ne peut pas préparer le logo.");
  context.imageSmoothingQuality = "high";
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, width, height);
  draw(context);
  return canvas;
}

async function readImage(file: File): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(file);
  const image = new Image();
  image.src = url;
  try {
    await image.decode();
    return image;
  } catch {
    throw new Error("Ce fichier n'est pas une image lisible. Choisissez un logo PNG, JPG, WebP ou SVG.");
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Crops the empty margins of a logo and gives it the size of the others. */
export async function prepareLogo(file: File): Promise<PreparedLogo> {
  const image = await readImage(file);
  // A drawing (SVG) can be enlarged without blur, a photo cannot
  const enlargement = file.type === "image/svg+xml" ? Infinity : 1;
  const scale = Math.min(enlargement, WORK_SIDE / Math.max(image.naturalWidth, image.naturalHeight));
  const width = Math.max(1, Math.round(image.naturalWidth * scale));
  const height = Math.max(1, Math.round(image.naturalHeight * scale));
  const whole = paint(width, height, (context) => context.drawImage(image, 0, 0, width, height));

  const area = drawnArea(whole.getContext("2d")!.getImageData(0, 0, width, height).data, width, height);
  if (!area) throw new Error("Ce logo est blanc : il ne se verrait pas sur le bandeau blanc. Choisissez sa version en couleur.");

  const size = logoSize(area.width, area.height);
  const reduction = Math.min(1, (size.width * DENSITY) / area.width);
  const finalWidth = Math.max(1, Math.round(area.width * reduction));
  const finalHeight = Math.max(1, Math.round(area.height * reduction));
  const logo = paint(finalWidth, finalHeight, (context) =>
    context.drawImage(whole, area.x, area.y, area.width, area.height, 0, 0, finalWidth, finalHeight)
  );
  // Browsers without WebP encoding give a PNG
  const blob = await new Promise<Blob | null>((resolve) => logo.toBlob(resolve, "image/webp", 0.92));
  if (!blob) throw new Error("Le logo n'a pas pu être préparé.");
  const name = `${file.name.replace(/\.[^.]+$/, "")}.${blob.type.split("/")[1]}`;
  return { file: new File([blob], name, { type: blob.type }), ...size };
}
