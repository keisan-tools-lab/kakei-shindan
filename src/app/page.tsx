import { Articles } from "@/components/Articles";
import { Hero } from "@/components/Hero";
import { Wizard } from "@/components/Wizard";
import { SITE } from "@/config/site";

export default function Home() {
  return (
    <div className="mx-auto max-w-3xl px-4">
      <Hero />

      <Wizard />
      <Articles />

      <p className="mt-10 text-xs text-muted">情報の確認日：{SITE.updated}。税金や制度、各社のサービス内容は変わることがあります。</p>
    </div>
  );
}
