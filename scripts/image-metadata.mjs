// Fails if an image in public/ or app/ carries metadata, which can include where a photo was taken.
// With --fix, removes it. The image data is copied as it is, so nothing is recompressed.
import {readdirSync, readFileSync, writeFileSync} from "node:fs";
import {join} from "node:path";

const PNG_METADATA = new Set(["eXIf", "tEXt", "iTXt", "zTXt", "tIME", "caBX"]);
const WEBP_METADATA = new Set(["EXIF", "XMP "]);
const VP8X_METADATA_FLAGS = 0x0c;

function cleanPng(data) {
  const kept = [data.subarray(0, 8)];
  for (let at = 8; at < data.length;) {
    const end = at + 12 + data.readUInt32BE(at);
    if (!PNG_METADATA.has(data.toString("latin1", at + 4, at + 8))) kept.push(data.subarray(at, end));
    at = end;
  }
  return Buffer.concat(kept);
}

function cleanWebp(data) {
  const kept = [];
  for (let at = 12; at < data.length;) {
    const type = data.toString("latin1", at, at + 4);
    const size = data.readUInt32LE(at + 4);
    const end = at + 8 + size + (size % 2);
    if (!WEBP_METADATA.has(type)) {
      const chunk = Buffer.from(data.subarray(at, end));
      if (type === "VP8X") chunk[8] &= ~VP8X_METADATA_FLAGS;
      kept.push(chunk);
    }
    at = end;
  }
  const body = Buffer.concat(kept);
  const header = Buffer.from("RIFF\0\0\0\0WEBP", "latin1");
  header.writeUInt32LE(body.length + 4, 4);
  return Buffer.concat([header, body]);
}

// Keeps what's needed to decode the image: JFIF (APP0), Adobe (APP14) and the color profile (in APP2).
function keepJpegSegment(marker, segment) {
  if (marker === 0xe0 || marker === 0xee) return true;
  if (marker === 0xe2) return segment.toString("latin1", 4, 15) === "ICC_PROFILE";
  return !(marker >= 0xe1 && marker <= 0xef) && marker !== 0xfe;
}

function cleanJpeg(data) {
  const kept = [data.subarray(0, 2)];
  let at = 2;
  while (at < data.length - 1) {
    if (data[at] !== 0xff) throw new Error("not a valid JPEG");
    const marker = data[at + 1];
    if (marker === 0xff) {
      at++;
      continue;
    }
    // Anything after the end marker is a second image or other extra data.
    if (marker === 0xd9) return Buffer.concat([...kept, data.subarray(at, at + 2)]);
    let end = at + 2 + data.readUInt16BE(at + 2);
    const segment = data.subarray(at, end);
    if (keepJpegSegment(marker, segment)) kept.push(segment);
    if (marker === 0xda) {
      const start = end;
      while (end < data.length - 1 && !(data[end] === 0xff && data[end + 1] !== 0 && !(data[end + 1] >= 0xd0 && data[end + 1] <= 0xd7))) end++;
      kept.push(data.subarray(start, end));
    }
    at = end;
  }
  throw new Error("JPEG ends early");
}

// A photo can be stored sideways, with metadata saying which way is up. Removing that would turn it.
function isRotated(data) {
  const start = data.indexOf("Exif\0\0", 0, "latin1");
  const tiff = start >= 0 ? start + 6 : data.indexOf("eXIf", 0, "latin1") + 4;
  if (tiff < 6) return false;
  const little = data.toString("latin1", tiff, tiff + 2) === "II";
  const u16 = (at) => little ? data.readUInt16LE(at) : data.readUInt16BE(at);
  const u32 = (at) => little ? data.readUInt32LE(at) : data.readUInt32BE(at);
  const directory = tiff + u32(tiff + 4);
  for (let i = 0; i < u16(directory); i++) {
    const entry = directory + 2 + 12 * i;
    if (u16(entry) === 0x0112) return u16(entry + 8) > 1;
  }
  return false;
}

function clean(data) {
  if (data.toString("latin1", 1, 4) === "PNG") return cleanPng(data);
  if (data.readUInt16BE(0) === 0xffd8) return cleanJpeg(data);
  if (data.toString("latin1", 8, 12) === "WEBP") return cleanWebp(data);
  throw new Error("not a PNG, JPEG or WebP, so it can't be checked: convert it to one of those");
}

const fix = process.argv.includes("--fix");
const problems = [];
let count = 0;

for (const folder of ["public", "app"]) {
  for (const name of readdirSync(folder, {recursive: true})) {
    if (!/\.(png|jpe?g|webp|avif|gif|heic|heif|tiff?)$/i.test(name)) continue;
    const path = join(folder, name);
    count++;
    try {
      const data = readFileSync(path);
      const cleaned = clean(data);
      if (cleaned.equals(data)) continue;
      if (!fix) {
        problems.push(`${path}: has metadata`);
      } else if (isRotated(data)) {
        problems.push(`${path}: relies on metadata to be the right way up: rotate it in an image editor, then try again`);
      } else {
        writeFileSync(path, cleaned);
        console.log(`${path}: metadata removed`);
      }
    } catch (error) {
      problems.push(`${path}: ${error.message}`);
    }
  }
}

if (problems.length > 0) {
  console.error(problems.join("\n"));
  if (!fix) console.error("\nTo remove metadata, run: npm run fix:images");
  process.exit(1);
}
console.log(`${count} images, no metadata left.`);
