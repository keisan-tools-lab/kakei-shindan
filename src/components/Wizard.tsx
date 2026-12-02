"use client";

// =============================================
// 5つのステップを順番に進む「ウィザード」
// =============================================
import { useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { StoreProvider, useStore } from "@/lib/store";
import { STEPS, StepBar } from "./StepBar";
import { AdBanner } from "./AdBanner";
import { Step1Profile } from "./steps/Step1Profile";
import { Step2Fixed } from "./steps/Step2Fixed";
import { Step3Points } from "./steps/Step3Points";
import { Step4Tax } from "./steps/Step4Tax";
import { Step5Future } from "./steps/Step5Future";

const TITLES = [
  "ステップ1：基本プロフィール",
  "ステップ2：家計＆サブスク・固定費の断捨離チェック",
  "ステップ3：キャッシュレス決済＆ポイ活の最適化",
  "ステップ4：ふるさと納税＆節税ガイド",
  "ステップ5：未来の資産シミュレーション＆始め方",
];

function Inner() {
  const { state, update, reset, restored } = useStore();
  const top = useRef<HTMLDivElement>(null);
  const step = Math.min(5, Math.max(1, state.step));
  // 進む(1)か戻る(-1)かで、切り替えの動きの向きを変える
  const [dir, setDir] = useState(1);

  const go = (n: number) => {
    setDir(n >= step ? 1 : -1);
    update((d) => { d.step = n; });
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div ref={top} className="scroll-mt-0">
      <StepBar step={step} onSelect={go} />

      {restored && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-surface-2 px-4 py-3 text-sm text-ink-2">
          <span>前回の入力内容を読み込みました。続きから診断できます。</span>
          <button type="button" onClick={reset} className="inline-flex items-center gap-1 font-bold text-ink underline">
            <RotateCcw size={14} aria-hidden /> 最初からやり直す
          </button>
        </div>
      )}

      <AnimatePresence mode="wait" initial={false} custom={dir}>
        <motion.div
          key={step}
          custom={dir}
          variants={{
            enter: (d: number) => ({ opacity: 0, x: 24 * d }),
            show: { opacity: 1, x: 0, transition: { duration: 0.28, ease: [0.2, 0.8, 0.2, 1] } },
            leave: (d: number) => ({ opacity: 0, x: -16 * d, transition: { duration: 0.16, ease: "easeIn" } }),
          }}
          initial="enter"
          animate="show"
          exit="leave"
        >
          <p className="mt-6 text-xs font-bold tracking-wider text-accent">
            ステップ <span className="num text-sm">{step}</span> / 5
          </p>
          <h2 className="mt-1 mb-4 text-xl font-bold text-ink sm:text-2xl">{TITLES[step - 1]}</h2>

          {step === 1 && <Step1Profile />}
          {step === 2 && <Step2Fixed />}
          {step === 3 && <Step3Points />}
          {step === 4 && <Step4Tax />}
          {step === 5 && <Step5Future />}
        </motion.div>
      </AnimatePresence>

      <div className="mt-6 flex items-center justify-between gap-3">
        {step > 1 ? (
          <button type="button" onClick={() => go(step - 1)} className="inline-flex min-h-12 items-center gap-1 rounded-xl border-2 border-line-strong px-4 font-bold text-ink hover:bg-surface-2">
            <ChevronLeft size={18} aria-hidden /> 戻る
          </button>
        ) : <span />}
        {step < 5 ? (
          <motion.button
            type="button"
            onClick={() => go(step + 1)}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex min-h-12 items-center gap-1 rounded-xl bg-emerald-600 px-6 font-bold text-white shadow-lg shadow-emerald-900/40 transition-colors hover:bg-emerald-500"
          >
            次へ：{STEPS[step].short}
            <ChevronRight size={18} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
          </motion.button>
        ) : (
          <button type="button" onClick={() => go(1)} className="inline-flex min-h-12 items-center gap-1 rounded-xl border-2 border-line-strong px-4 font-bold text-ink hover:bg-surface-2">
            <RotateCcw size={16} aria-hidden /> ステップ1から見直す
          </button>
        )}
      </div>

      {step < 5 && <AdBanner slotName="afterStep" />}
    </div>
  );
}

export function Wizard() {
  return (
    // reducedMotion="user"：スマホなどで「動きを減らす」にしている人には動かさない
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <Inner />
      </StoreProvider>
    </MotionConfig>
  );
}
