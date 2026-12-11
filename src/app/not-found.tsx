import Image from "next/image";
import { MagneticButton } from "@/components/animations/MagneticButton";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-pure px-5 pt-24 pb-16 sm:px-8">
      <div className="pointer-events-none absolute inset-0 opacity-25">
        <Image
          src="/assets/images/hero/hero-rim.webp"
          alt="SHA CoolEase LTD compressor silhouette in darkness"
          fill
          sizes="(min-width: 1024px) 1200px, 100vw"
          className="object-cover"
        />
      </div>
      <div className="relative z-10 mx-auto max-w-2xl text-center space-y-6 border border-gunmetal bg-charcoal/90 p-10 backdrop-blur-md">
        <p className="tech-label text-steel">ERROR 404 // CIRCUIT NOT FOUND</p>
        <h1 className="display-section text-ice">BELOW ZERO SIGNAL LOST.</h1>
        <p className="text-sm leading-relaxed text-silver">
          The requested engineering specification or route does not exist or has been relocated.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <MagneticButton href="/" variant="primary">
            Return to Studio
          </MagneticButton>
          <MagneticButton href="/request-a-quote" variant="secondary">
            Request a Quote
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
