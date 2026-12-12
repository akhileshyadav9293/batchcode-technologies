import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main id="main-content" className="section-padding">
      <div className="container-shell text-center">
        <p className="eyebrow">404</p>
        <h1 className="section-title mt-4">Page not found</h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-slate-400">
          The page you requested does not exist or may have moved.
        </p>
        <Button href="/" className="mt-7">
          Return home
        </Button>
      </div>
    </main>
  );
}
