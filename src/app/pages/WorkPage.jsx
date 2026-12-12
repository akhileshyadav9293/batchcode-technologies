import PageIntro from "@/components/sections/common/PageIntro";
import Portfolio from "@/components/sections/portfolio/Portfolio";

export default function WorkPage() {
  return (
    <main id="main-content">
      <PageIntro eyebrow="SELECTED WORK" title="Digital concepts across industries." description="Explore illustrative websites and apps for businesses in education, healthcare, finance, retail, travel, and more." />
      <Portfolio showFilters />
    </main>
  );
}