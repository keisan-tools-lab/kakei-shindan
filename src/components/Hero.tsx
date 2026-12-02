"use client";

// =============================================
// ページ上部の見出し（順番にふわっと表示）
// =============================================
import { motion, MotionConfig } from "motion/react";
import { Clock, Gift, Lock, UserX } from "lucide-react";

const TRUST = [
  { icon: Gift, text: "無料" },
  { icon: UserX, text: "登録不要" },
  { icon: Clock, text: "約3分" },
  { icon: Lock, text: "入力内容は送信されません" },
];

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.2, 0.8, 0.2, 1] as const } },
};

export function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      {/* 見出しと説明は最初から表示（表示の速さ・検索エンジンのため）。特長のバッジだけ順番に表示 */}
      <section className="pt-8 pb-4">
        <h1 className="text-2xl leading-snug font-bold text-balance text-ink sm:text-3xl">
          家計のムダ削減から、ポイ活・ふるさと納税・新NISAまで。
          <br className="hidden sm:block" />
          あなたの家計を<span className="text-accent">5ステップ</span>でまるっと診断
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-2">
          質問に答えていくだけで、毎月生み出せるお金と、それを積み立てたときの将来の資産がわかります。
          入力した内容はこのブラウザに自動で保存されます。
        </p>
        <motion.ul
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } } }}
          className="mt-4 flex flex-wrap gap-2" aria-label="このサイトの特長">
          {TRUST.map(({ icon: Icon, text }) => (
            <motion.li
              variants={item}
              key={text}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-surface/70 px-3 py-1.5 text-xs font-bold text-ink-2 backdrop-blur"
            >
              <Icon size={14} aria-hidden className="text-accent" />
              {text}
            </motion.li>
          ))}
        </motion.ul>
      </section>
    </MotionConfig>
  );
}
