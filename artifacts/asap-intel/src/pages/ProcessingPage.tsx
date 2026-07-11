import { useEffect, useState, useRef, useCallback } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Shield, AlertTriangle, Clock, Check } from "lucide-react";
import { useAppContext } from "../context/AppContext";
import { goldenPathJourney } from "@/lib/goldenPathJourney";

const STATUS_LINES = [
  "Reading investor profile against DPIIT Consolidated FDI Policy 2020...",
  "Checking sectoral FDI cap and automatic route eligibility...",
  "Scanning RBI Master Directions for instrument structuring requirements...",
  "Running Press Note 3 land-border country screening...",
  "Cross-referencing SEBI FPI registration criteria...",
  "Assessing CCI merger control threshold applicability...",
  "Compiling compliance timeline and filing obligations...",
  "Generating source-cited intelligence brief...",
];

const STEP_INTERVAL_MS = 1800;
const FETCH_TIMEOUT_MS = 130_000;

type ErrorKind = "timeout" | "network";

export default function ProcessingPage() {
  const [, setLocation] = useLocation();
  const { wizardData, setJourneyData } = useAppContext();

  const [visibleCount, setVisibleCount] = useState(1);
  const [minTimeDone, setMinTimeDone] = useState(false);
  const [apiDone, setApiDone] = useState(false);
  const [apiError, setApiError] = useState<ErrorKind | null>(null);

  const abortRef = useRef<AbortController | null>(null);

  // Navigate when both conditions met
  useEffect(() => {
    if (apiDone && minTimeDone) {
      setLocation("/journey");
    }
  }, [apiDone, minTimeDone, setLocation]);

  // Sequential step reveal — each step appears every STEP_INTERVAL_MS
  useEffect(() => {
    if (visibleCount >= STATUS_LINES.length) {
      const t = setTimeout(() => setMinTimeDone(true), STEP_INTERVAL_MS);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setVisibleCount(v => v + 1), STEP_INTERVAL_MS);
    return () => clearTimeout(t);
  }, [visibleCount]);

  // API call
  const callApi = useCallback(() => {
    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setApiError(null);
    setApiDone(false);

    const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

    fetch("/api/generate-journey", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ wizardData }),
      signal: controller.signal,
    })
      .then(async (res) => {
        clearTimeout(timeoutId);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json() as { journey: unknown };
        setJourneyData(data.journey as Parameters<typeof setJourneyData>[0]);
        setApiDone(true);
      })
      .catch((err: unknown) => {
        clearTimeout(timeoutId);
        const isAbort =
          err instanceof Error &&
          (err.name === "AbortError" || err.message.includes("abort"));
        setApiError(isAbort ? "timeout" : "network");
      });
  }, [wizardData, setJourneyData]);

  useEffect(() => {
    callApi();
    return () => { abortRef.current?.abort(); };
  }, [callApi]);

  // ── Error state ──────────────────────────────────────────────────────────
  if (apiError) {
    const isTimeout = apiError === "timeout";
    return (
      <div className="min-h-[100dvh] bg-white flex flex-col items-center justify-center p-6 gap-5">
        <div className="absolute top-8 flex items-center gap-2">
          <Shield size={32} className="text-[#A65E46]" />
          <span className="text-[#07203F] font-semibold text-xl">ASAPIntel</span>
        </div>

        {isTimeout ? (
          <Clock size={40} className="text-[#D97706]" />
        ) : (
          <AlertTriangle size={40} className="text-[#D97706]" />
        )}

        <p className="text-[18px] font-medium text-[#02000D]">
          {isTimeout
            ? "Analysis is taking longer than expected"
            : "Analysis could not be completed"}
        </p>
        <p className="text-[14px] text-[#7A6E66] text-center max-w-xs leading-relaxed">
          {isTimeout
            ? "ASAPIntel is processing a complex regulatory analysis and hasn't responded yet. The analysis is still likely running — retry to check, or load a demo to explore the journey format."
            : "There was a problem reaching the analysis engine. Please check your connection and try again."}
        </p>
        <div className="flex items-center gap-3 mt-2">
          <button
            onClick={callApi}
            className="px-6 py-2.5 bg-[#A65E46] text-white text-[14px] font-medium rounded-lg hover:bg-[#8F4F3A] transition-colors"
          >
            Retry
          </button>
          <button
            onClick={() => {
              setJourneyData(goldenPathJourney);
              setLocation("/journey");
            }}
            className="px-6 py-2.5 bg-[#07203F] text-white text-[14px] font-medium rounded-lg hover:bg-[#0A2F5A] transition-colors"
          >
            Load Demo Journey
          </button>
        </div>
      </div>
    );
  }

  // ── Processing state ─────────────────────────────────────────────────────
  const progressPct = Math.min(
    100,
    Math.round((visibleCount / STATUS_LINES.length) * 100)
  );

  return (
    <div className="min-h-[100dvh] bg-white flex flex-col items-center justify-center px-6">

      {/* Logo */}
      <div className="absolute top-8 flex items-center gap-2">
        <Shield size={28} className="text-[#A65E46]" />
        <span className="text-[#07203F] font-semibold text-[18px]">ASAPIntel</span>
      </div>

      <div className="w-full max-w-[560px] flex flex-col">

        <h2 className="text-[26px] font-semibold text-[#02000D] text-center leading-snug mb-2">
          Analyzing Your Investment Scenario
        </h2>
        <p className="text-[15px] text-[#7A6E66] text-center mb-10 max-w-[500px] mx-auto leading-relaxed">
          Reasoning through six regulatory frameworks simultaneously — cross-referencing where rules from different bodies interact and conflict.
        </p>

        {/* Sequential status lines */}
        <div className="space-y-3 w-full">
          {STATUS_LINES.slice(0, visibleCount).map((line, i) => {
            const isActive = i === visibleCount - 1;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="flex items-center gap-3"
              >
                {isActive ? (
                  <div className="relative w-3 h-3 shrink-0">
                    <span className="absolute inset-0 rounded-full bg-[#A65E46] opacity-30 animate-ping" />
                    <span className="absolute inset-0 rounded-full bg-[#A65E46]" />
                  </div>
                ) : (
                  <Check size={13} className="text-[#10B981] shrink-0" />
                )}
                <p className={`text-[14px] leading-snug ${isActive ? "text-[#02000D] font-medium" : "text-[#7A6E66]"}`}>
                  {line}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Progress bar */}
        <div className="mt-10 w-full">
          <div className="w-full bg-[#EBDED4] h-[3px] rounded-full overflow-hidden">
            <motion.div
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="h-full bg-[#A65E46] rounded-full"
            />
          </div>
          <p className="text-[11px] text-[#7A6E66] text-center mt-3">
            {visibleCount < STATUS_LINES.length
              ? "Analyzing — this may take a moment."
              : "Finalizing your intelligence brief..."}
          </p>
        </div>

      </div>
    </div>
  );
}
