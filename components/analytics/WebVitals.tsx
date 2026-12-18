"use client";

import { useEffect } from "react";
import { onCLS, onINP, onLCP, type Metric } from "web-vitals";
import { trackEvent } from "@/lib/analytics";

/**
 * One report per visit, after the metric settles. GA4 stores `value` as an
 * integer, so CLS 0.1 is sent as 100. `metric_rating` is "good" when this
 * visit is within the pass line: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1.
 * A page passes when 75% of these visits are "good".
 */
function report(metric: Metric) {
  const value =
    metric.name === "CLS"
      ? Math.round(metric.value * 1000)
      : Math.round(metric.value);
  trackEvent(metric.name, {
    value,
    metric_id: metric.id,
    metric_rating: metric.rating,
  });
}

export function WebVitals() {
  useEffect(() => {
    onLCP(report);
    onINP(report);
    onCLS(report);
  }, []);
  return null;
}
