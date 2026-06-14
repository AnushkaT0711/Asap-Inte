import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Shield, CheckCircle, Loader2 } from "lucide-react";

const tasks = [
  { id: 1, text: "Verifying investment parameters...", duration: 700 },
  { id: 2, text: "Scanning DPIIT Consolidated FDI Policy 2020...", duration: 800 },
  { id: 3, text: "Cross-referencing RBI Master Directions on FEMA...", duration: 800 },
  { id: 4, text: "Checking SEBI FPI and AIF Regulations...", duration: 700 },
  { id: 5, text: "Analyzing CCI merger control thresholds...", duration: 700 },
  { id: 6, text: "Assessing sector-specific regulatory conditions...", duration: 800 },
  { id: 7, text: "Compiling your preliminary assessment...", duration: 700 }
];

export default function ProcessingPage() {
  const [, setLocation] = useLocation();
  const [completedTasks, setCompletedTasks] = useState<number[]>([]);
  const [currentTask, setCurrentTask] = useState(1);

  useEffect(() => {
    let accumulatedDelay = 0;
    const timeouts: NodeJS.Timeout[] = [];

    tasks.forEach((task) => {
      accumulatedDelay += task.duration;
      
      const timeout1 = setTimeout(() => {
        setCompletedTasks(prev => [...prev, task.id]);
        if (task.id < 7) {
          setCurrentTask(task.id + 1);
        }
      }, accumulatedDelay);
      
      timeouts.push(timeout1);
    });

    const finalTimeout = setTimeout(() => {
      setLocation("/report-preview");
    }, 5500);

    return () => {
      timeouts.forEach(clearTimeout);
      clearTimeout(finalTimeout);
    };
  }, [setLocation]);

  return (
    <div className="min-h-[100dvh] bg-white flex flex-col items-center justify-center p-6">
      
      <div className="absolute top-8 flex items-center justify-center flex-col gap-2">
        <div className="flex items-center gap-2">
          <Shield size={32} className="text-[#A65E46]" />
          <span className="text-[#07203F] font-semibold text-xl">Asap Intel</span>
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
        {tasks.map((task, index) => {
          const isCompleted = completedTasks.includes(task.id);
          const isCurrent = currentTask === task.id;
          const isPending = !isCompleted && !isCurrent;

          if (isPending && task.id > currentTask + 1) return null; // Only show current, completed, and next one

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
