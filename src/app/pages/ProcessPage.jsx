import PageIntro from "@/components/sections/common/PageIntro";
import Process from "@/components/sections/process/Process";

export default function ProcessPage() {
  return (
    <main id="main-content">
      <PageIntro eyebrow="HOW WE WORK" title="A thoughtful process, from first idea to launch." description="A clear set of steps keeps your project moving and makes sure every decision serves a real purpose." />
      <Process />
    </main>
  );
}