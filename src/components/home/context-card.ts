import { contextPhotoCrop } from "./context-image";

export type ContextMoment = {
  time?: string;
  category: string;
  title: string;
  detail: string;
  color?: string;
  tile?: number;
  emoji?: string;
  image?: string;
  shape: "square";
  style: "type" | "photoCaption" | "insightCard" | "stepCard";
  big?: string;
  statValue?: string;
  statUnit?: string;
  letter?: string;
};

/** Plate pixel size; mesh geometry mirrors this aspect ratio. */
// The approved four frosted-glass treatments are independent of story content.
export const CONTEXT_CARD_TREATMENTS = ["type", "photoCaption", "insightCard", "stepCard"] as const;
export const CONTEXT_CARD_SIZE = {
  square: { width: 960, height: 960 },
} as const;

const EMOJI_FONT = "'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif";

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const lines: string[] = [];
  for (const word of text.split(" ")) {
    const last = lines[lines.length - 1];
    if (last && ctx.measureText(`${last} ${word}`).width <= maxWidth) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines;
}

function clampLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, max: number) {
  const lines = wrapLines(ctx, text, maxWidth);
  if (lines.length <= max) return lines;
  const kept = lines.slice(0, max);
  let last = kept[max - 1] ?? "";
  while (ctx.measureText(`${last}…`).width > maxWidth && last.length > 1) last = last.slice(0, -1).trimEnd();
  kept[max - 1] = `${last}…`;
  return kept;
}

/** Paint only the card interior. Mesh geometry and choreography stay independent. */
export function paintContextCard(ctx: CanvasRenderingContext2D, image: HTMLImageElement, moment: ContextMoment, css: CSSStyleDeclaration) {
  const width = ctx.canvas.width, height = ctx.canvas.height;
  const token = (name: string) => css.getPropertyValue(`--${name}`).trim();
  const ink = token("ink"), limeTint = token("lime-tint"), coral = token("coral");
  const steel = token(moment.color ?? "context-steel");
  const title = moment.title.replace(/[“”]/g, "");
  ctx.clearRect(0, 0, width, height);
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "left";

  const geist = (size: number, weight = 500) => `${weight} ${size}px 'Geist', sans-serif`;
  const hand = (size: number) => `600 ${size}px 'Caveat', cursive`;
  const emoji = (size: number) => `${size}px ${EMOJI_FONT}`;
  const fill = (color: string) => { ctx.fillStyle = color; ctx.fillRect(0, 0, width, height); };
  /** Frosted glass fill: 45% opacity so the blurred scene shows through. */
  const fillGlass = (color: string) => { ctx.save(); ctx.globalAlpha = 0.45; fill(color); ctx.restore(); };
  const paintPhoto = () => {
    const scale = Math.max(width / image.width, height / image.height);
    const crop = moment.image
      ? { x: (image.width - width / scale) / 2, y: (image.height - height / scale) / 2, width: width / scale, height: height / scale }
      : contextPhotoCrop(image.width, image.height, moment.tile ?? 0, width, height);
    ctx.drawImage(image, crop.x, crop.y, crop.width, crop.height, 0, 0, width, height);
  };
  const fittedCopy = (text: string, x: number, y: number, w: number, h: number, size: number, centered = false) => {
    let lines: string[] = [], lineHeight = size * 1.3;
    do {
      ctx.font = geist(size, 400); lines = wrapLines(ctx, text, w); lineHeight = size * 1.3;
      if (lines.length * lineHeight <= h) break;
      size -= 1;
    } while (size > 16);
    lines.forEach((line, i) => ctx.fillText(line, centered ? x + w / 2 : x, y + size + i * lineHeight));
  };
  /** One colored glass surface, without a pale wrapper or glowing inner panel. */
  const coloredCard = (label: string, glyph: string, color: string) => {
    fillGlass(color);
    ctx.fillStyle = ink;
    ctx.textAlign = "center";
    ctx.font = hand(96);
    ctx.fillText(label, width / 2, 190);
    ctx.font = emoji(190);
    ctx.fillText(glyph, width / 2, 490);
    fittedCopy(moment.detail, 80, 540, width - 160, 340, 64, true);
    ctx.textAlign = "left";
  };

  switch (moment.style) {
    case "type": {
      fillGlass(steel);
      ctx.fillStyle = ink;
      ctx.font = geist(38, 500);
      ctx.fillText(moment.category, 74, 100);
      ctx.font = geist(92, 500);
      clampLines(ctx, moment.detail, width - 150, 5).forEach((line, i) => ctx.fillText(line, 74, 244 + i * 120));
      break;
    }
    case "photoCaption": {
      paintPhoto();
      const fade = ctx.createLinearGradient(0, height * 0.5, 0, height);
      fade.addColorStop(0, token("context-photo-fade-start"));
      fade.addColorStop(1, token("context-photo-fade-end"));
      ctx.fillStyle = fade;
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = ink;
      let size = 76;
      do { ctx.font = geist(size, 600); size -= 4; } while (ctx.measureText(title).width > width - 96 && size > 44);
      ctx.fillText(title, 48, height - 108);
      break;
    }
    case "insightCard": {
      coloredCard("Phinlo's insight", "💡", coral);
      break;
    }
    case "stepCard": {
      coloredCard("Next Step", "➡️", limeTint);
      break;
    }
  }
}
