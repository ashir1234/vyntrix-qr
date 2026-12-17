import { buildQrOptions } from "./options";
import { isCustomDotType, patternQrScans } from "./patternCanvas";
import type { QrStyle } from "./types";

type BarcodeDetectorLike = {
  detect: (source: CanvasImageSource) => Promise<{ rawValue: string }[]>;
};

function detector(): BarcodeDetectorLike | null {
  const Ctor = (
    window as unknown as {
      BarcodeDetector?: new (opts: { formats: string[] }) => BarcodeDetectorLike;
    }
  ).BarcodeDetector;
  if (!Ctor) return null;
  return new Ctor({ formats: ["qr_code"] });
}

/** True when the downloaded picture can be read. Null when this browser has no scanner. */
export async function qrScans(data: string, style: QrStyle): Promise<boolean | null> {
  if (isCustomDotType(style.dotType)) return patternQrScans(data, style);
  const eye = detector();
  if (!eye) return null;
  const mod = await import("qr-code-styling");
  const qr = new mod.default(buildQrOptions({ data, style, size: 640 }));
  const raw = await qr.getRawData("png");
  if (!raw) return false;
  const bitmap = await createImageBitmap(raw as Blob);
  const codes = await eye.detect(bitmap);
  return codes.length > 0;
}
