"use client";

import { useState } from "react";

/** 10:1 rule. Width stays at 2 cm when one tenth of the distance is smaller. */
export function minQrCm(distanceCm: number) {
  if (!Number.isFinite(distanceCm) || distanceCm <= 0) return null;
  const raw = distanceCm / 10;
  return Math.max(2, Math.round(raw * 10) / 10);
}

export function QrSizeCalculator() {
  const [distance, setDistance] = useState("30");
  const distanceCm = Number(distance);
  const size = minQrCm(distanceCm);
  const inches = size == null ? null : Math.round((size / 2.54) * 10) / 10;
  const tenth = Number.isFinite(distanceCm) ? distanceCm / 10 : null;
  const heldAtFloor = size != null && tenth != null && tenth < 2;

  return (
    <form
      className="mt-8 rounded-xl border border-[var(--border)] p-4"
      onSubmit={(e) => e.preventDefault()}
    >
      <h2 className="text-2xl font-semibold">QR code size calculator</h2>
      <label className="mt-3 block text-sm text-[var(--muted)]" htmlFor="scan-distance">
        How far away will people scan? (cm)
      </label>
      <input
        id="scan-distance"
        inputMode="decimal"
        className="mt-1 w-full max-w-xs rounded-lg border border-[var(--border)] bg-transparent px-3 py-2"
        value={distance}
        onChange={(e) => setDistance(e.target.value)}
      />
      <p className="mt-3 text-[var(--muted)]">
        {size == null ? (
          "Enter a distance greater than zero."
        ) : (
          <>
            Minimum code width:{" "}
            <strong className="text-[var(--foreground)]">
              {size} cm ({inches} in)
            </strong>
            .{" "}
            {heldAtFloor
              ? "One tenth of this distance is smaller than 2 cm, so the width stays at 2 cm."
              : "That is one tenth of the scan distance."}{" "}
            Rule of thumb only. On December 17, 2026 an iPhone and an Android
            phone both read a printed code, and the scan distance was not
            recorded, so this formula is unchanged. A logo, a long URL, or a
            curved pack needs more. The quiet zone sits outside this width.
          </>
        )}
      </p>
    </form>
  );
}
