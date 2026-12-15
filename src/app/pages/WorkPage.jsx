import PageIntro from "@/components/sections/common/PageIntro";
import Portfolio from "@/components/sections/portfolio/Portfolio";

export default function WorkPage() {
  return (
    <main id="main-content">
      <PageIntro
        eyebrow="OUR WORK"
        title="Client work, with concept projects clearly marked."
        description="Review client websites alongside illustrative concept projects. Concept and demo work is labelled as such and is not presented as completed client engagements."
      />
      <Portfolio showFilters />
    </main>
  );
}