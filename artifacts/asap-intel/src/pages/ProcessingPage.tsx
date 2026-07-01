import { useEffect, useState, useRef, useCallback } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, AlertTriangle, Clock } from "lucide-react";
import { useAppContext } from "../context/AppContext";
import { goldenPathJourney } from "@/lib/goldenPathJourney";

const REASONING_MESSAGES = [
  "Reading your investor profile against DPIIT's Consolidated FDI Policy...",
  "Cross-referencing FEMA rules with your chosen instrument — this is where most investors get surprised...",
  "Checking if your sector has hidden licensing requirements beyond the FDI cap...",
  "Mapping the 30-day, 90-day, and 180-day compliance clocks that start the moment your funds land...",
  "Identifying where regulations from different bodies contradict each other — these are your ambiguity flags...",
  "Building your personalized compliance timeline. Almost there...",
  "One last check — scanning for any CCI merger control implications...",
  "Structuring your FDI intelligence journey...",
];

const MSG_INTERVAL_MS = 3000;
const MIN_DISPLAY_MS = 8000;
const PROGRESS_DURATION_MS = 120_000;
const SLOW_THRESHOLD_MS = 30_000;
const FETCH_TIMEOUT_MS = 130_000;

type ErrorKind = "timeout" | "network";

export default function ProcessingPage() {
  const [, setLocation] = useLocation();
  const { wizardData, setJourneyData } = useAppContext();

  const [msgIndex, setMsgIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const [apiDone, setApiDone] = useState(false);
  const [apiError, setApiError] = useState<ErrorKind | null>(null);
  const [minTimeDone, setMinTimeDone] = useState(false);
  const [isSlow, setIsSlow] = useState(false);

  const abortRef = useRef<AbortController | null>(null);

  // Navigate when both conditions met
  useEffect(() => {
    if (apiDone && minTimeDone) {
      setLocation("/journey");
    }
  }, [apiDone, minTimeDone, setLocation]);

  // Minimum display timer (8 seconds)
  useEffect(() => {
    const t = setTimeout(() => setMinTimeDone(true), MIN_DISPLAY_MS);
    return () => clearTimeout(t);
  }, []);

  // "Taking longer than expected" notice after SLOW_THRESHOLD_MS
  useEffect(() => {
    const t = setTimeout(() => setIsSlow(true), SLOW_THRESHOLD_MS);
    return () => clearTimeout(t);
  }, []);

  // Rotate reasoning messages — fade out then swap then fade in
  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setMsgIndex(prev => (prev + 1) % REASONING_MESSAGES.length);
        setVisible(true);
      }, 400);
    }, MSG_INTERVAL_MS);
    return () => clearInterval(interval);
  }, []);

  // API call — extracted so Retry can re-fire it
  const callApi = useCallback(() => {
    // Cancel any in-flight request
    if (abortRef.current) {
      abortRef.current.abort();
    }
    const controller = new AbortController();
    abortRef.current = controller;

    setApiError(null);
    setApiDone(false);
    setIsSlow(false);

    // Set up the fetch timeout
    const timeoutId = setTimeout(() => {
      controller.abort();
    }, FETCH_TIMEOUT_MS);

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

  // Fire on mount in parallel with display timers
  useEffect(() => {
    callApi();
    return () => {
      abortRef.current?.abort();
    };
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
            ? "Claude is processing a complex regulatory analysis and hasn't responded yet. The analysis is still likely running — retry to check, or load a demo to explore the journey format."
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
  return (
    <div className="min-h-[100dvh] bg-white flex flex-col items-center justify-center px-6">

      {/* Logo */}
      <div className="absolute top-8 flex items-center gap-2">
        <Shield size={28} className="text-[#A65E46]" />
        <span className="text-[#07203F] font-semibold text-[18px]">ASAPIntel</span>
      </div>

      <div className="w-full max-w-[560px] flex flex-col items-center">

        {/* TOP: heading + sub */}
        <h2 className="text-[26px] font-semibold text-[#02000D] text-center leading-snug">
          Analyzing Your Investment Scenario
        </h2>
        <p className="text-[15px] text-[#7A6E66] text-center mt-3 max-w-[500px] leading-relaxed">
          I'm reasoning through six regulatory frameworks simultaneously. Unlike a keyword search, I'm cross-referencing where rules from different bodies interact and conflict. This takes a moment — the same work that takes a legal team weeks.
        </p>

        {/* MIDDLE: animated reasoning message */}
        <div className="mt-10 w-full min-h-[56px] flex items-start gap-3">
          {/* Pulse dot */}
          <div className="shrink-0 mt-[3px] relative w-3 h-3">
            <span className="absolute inset-0 rounded-full bg-[#A65E46] opacity-30 animate-ping" />
            <span className="absolute inset-0 rounded-full bg-[#A65E46]" />
          </div>

          <AnimatePresence mode="wait">
            {visible && (
              <motion.p
                key={msgIndex}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="text-[16px] text-[#3D3630] leading-relaxed"
              >
                {REASONING_MESSAGES[msgIndex]}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* BOTTOM: progress bar */}
        <div className="mt-10 w-full">
          <div className="w-full bg-[#EBDED4] h-[3px] rounded-full overflow-hidden">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "95%" }}
              transition={{ duration: PROGRESS_DURATION_MS / 1000, ease: "linear" }}
              className="h-full bg-[#A65E46] rounded-full"
            />
          </div>
          <p className="text-[11px] text-[#7A6E66] text-center mt-3">
            Typically 30–90 seconds. The same analysis would take a legal team 4–8 weeks.
          </p>
        </div>

        {/* Slow notice — shown after SLOW_THRESHOLD_MS */}
        <AnimatePresence>
          {isSlow && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-6 flex items-start gap-2 text-[13px] text-[#7A6E66] bg-[#FAF5F2] border border-[#EBDED4] rounded-lg px-4 py-3 max-w-[460px]"
            >
              <Clock size={15} className="shrink-0 mt-[1px] text-[#A65E46]" />
              <span>
                Claude is working through a complex scenario — this can take up to 2 minutes for detailed analyses. Hang tight.
              </span>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
