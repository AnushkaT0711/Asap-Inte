import { useEffect, useState, useRef, useCallback } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Shield, CheckCircle, Loader2, AlertTriangle } from "lucide-react";
import { useAppContext } from "../context/AppContext";
import { goldenPathJourney } from "@/lib/goldenPathJourney";

const tasks = [
  { id: 1, text: "Verifying investment parameters...", duration: 700 },
  { id: 2, text: "Scanning DPIIT Consolidated FDI Policy 2020...", duration: 800 },
  { id: 3, text: "Cross-referencing RBI Master Directions on FEMA...", duration: 800 },
  { id: 4, text: "Checking SEBI FPI and AIF Regulations...", duration: 700 },
  { id: 5, text: "Analyzing CCI merger control thresholds...", duration: 700 },
  { id: 6, text: "Assessing sector-specific regulatory conditions...", duration: 800 },
  { id: 7, text: "Compiling your preliminary assessment...", duration: 700 }
];

const ANIM_DURATION_MS = tasks.reduce((sum, t) => sum + t.duration, 0); // 5200

export default function ProcessingPage() {
  const [, setLocation] = useLocation();
  const { wizardData, setJourneyData } = useAppContext();

  const [completedTasks, setCompletedTasks] = useState<number[]>([]);
  const [currentTask, setCurrentTask] = useState(1);
  const [animDone, setAnimDone] = useState(false);
  const [apiDone, setApiDone] = useState(false);
  const [apiError, setApiError] = useState(false);

  // Keep a ref so the retry callback always sees the latest flags
  const animDoneRef = useRef(false);

  // Navigate when both animation and API are done
  useEffect(() => {
    if (animDone && apiDone) {
      setLocation("/journey");
    }
  }, [animDone, apiDone, setLocation]);

  // Animation effect — runs once on mount
  useEffect(() => {
    let accumulatedDelay = 0;
    const timeouts: ReturnType<typeof setTimeout>[] = [];

    tasks.forEach((task) => {
      accumulatedDelay += task.duration;
      const t = setTimeout(() => {
        setCompletedTasks(prev => [...prev, task.id]);
        if (task.id < tasks.length) setCurrentTask(task.id + 1);
      }, accumulatedDelay);
      timeouts.push(t);
    });

    const animEnd = setTimeout(() => {
      animDoneRef.current = true;
      setAnimDone(true);
    }, ANIM_DURATION_MS);
    timeouts.push(animEnd);

    return () => timeouts.forEach(clearTimeout);
  }, []); // intentionally no deps — animation runs exactly once

  // API call — extracted so Retry can re-fire it
  const callApi = useCallback(() => {
    setApiError(false);
    setApiDone(false);

    fetch("/api/generate-journey", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ wizardData }),
    })
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json() as { journey: unknown };
        setJourneyData(data.journey as Parameters<typeof setJourneyData>[0]);
        setApiDone(true);
      })
      .catch(() => {
        setApiError(true);
      });
  }, [wizardData, setJourneyData]);

  // Fire on mount in parallel with animation
  useEffect(() => {
    callApi();
  }, [callApi]);

  // ── Error state ──────────────────────────────────────────────────────────
  if (apiError) {
    return (
      <div className="min-h-[100dvh] bg-white flex flex-col items-center justify-center p-6 gap-5">
        <div className="absolute top-8 flex items-center gap-2">
          <Shield size={32} className="text-[#A65E46]" />
          <span className="text-[#07203F] font-semibold text-xl">ASAP Intel</span>
        </div>

        <AlertTriangle size={40} className="text-[#D97706]" />
        <p className="text-[18px] font-medium text-[#02000D]">Analysis could not be completed</p>
        <p className="text-[14px] text-[#7A6E66] text-center max-w-xs">
          There was a problem reaching the analysis engine. Please check your connection and try again.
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

  // ── Normal animation state ───────────────────────────────────────────────
  return (
    <div className="min-h-[100dvh] bg-white flex flex-col items-center justify-center p-6">

      <div className="absolute top-8 flex items-center justify-center flex-col gap-2">
        <div className="flex items-center gap-2">
          <Shield size={32} className="text-[#A65E46]" />
          <span className="text-[#07203F] font-semibold text-xl">ASAP Intel</span>
        </div>
      </div>

      <div className="h-16"></div>

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="w-11 h-11 rounded-full border-[3px] border-[#EBDED4] border-t-[#A65E46]"
      />

      <h3 className="text-[20px] font-medium text-[#02000D] mt-5">Analyzing your FDI parameters...</h3>
      <p className="text-[14px] text-[#7A6E66] mt-2">Cross-referencing 6 regulatory bodies and 15+ Press Notes</p>

      <div className="mt-10 w-full max-w-[440px] space-y-3">
        {tasks.map((task) => {
          const isCompleted = completedTasks.includes(task.id);
          const isCurrent = currentTask === task.id;
          const isPending = !isCompleted && !isCurrent;

          if (isPending && task.id > currentTask + 1) return null;

          return (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3"
            >
              {isCompleted ? (
                <CheckCircle size={16} className="text-[#10B981] shrink-0" />
              ) : isCurrent ? (
                <Loader2 size={16} className="text-[#D9AA90] animate-spin shrink-0" />
              ) : (
                <div className="w-4 h-4 rounded-full border border-[#E8E0D8] shrink-0"></div>
              )}

              <span className={`text-[14px] ${isCompleted ? 'text-[#02000D]' : 'text-[#7A6E66]'}`}>
                {task.text}
              </span>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-12 w-full max-w-[440px] bg-[#EBDED4] h-1 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 5.2, ease: "linear" }}
          className="h-full bg-[#A65E46]"
        />
      </div>

    </div>
  );
}
