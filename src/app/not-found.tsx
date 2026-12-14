import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-charcoal px-5 py-20 sm:px-8">
      <div className="max-w-lg rounded-[8px] border border-gunmetal bg-pure p-8 text-center space-y-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-blue">
          Error 404 · Page Not Found
        </p>
        <h1 className="display-page text-ice">Signal lost. Page not found.</h1>
        <p className="body text-silver">
          The requested page or engineering resource could not be located on this domain.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-[6px] bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-navy"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return to Homepage</span>
          </Link>
          <Link
            href="/remote-chillers"
            className="inline-flex min-h-[46px] items-center rounded-[6px] border border-gunmetal bg-pure px-5 py-2.5 text-sm font-semibold text-ice transition-colors hover:bg-charcoal"
          >
            Remote Chillers
          </Link>
          <Link
            href="/cold-rooms"
            className="inline-flex min-h-[46px] items-center rounded-[6px] border border-gunmetal bg-pure px-5 py-2.5 text-sm font-semibold text-ice transition-colors hover:bg-charcoal"
          >
            Cold Rooms
          </Link>
        </div>
      </div>
    </section>
  );
}
