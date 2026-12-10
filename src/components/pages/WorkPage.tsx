import PageIntro from "@/components/sections/PageIntro";
import Portfolio from "@/components/sections/Portfolio";

export default function WorkPage() {
  return (
    <main id="main-content">
      <PageIntro eyebrow="SELECTED WORK" title="Digital concepts across industries." description="Explore illustrative websites and apps for businesses in education, healthcare, finance, retail, travel, and more." />
      <Portfolio />
    </main>
  );
}