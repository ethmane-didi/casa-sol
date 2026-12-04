import Link from "next/link";

import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main id="main" className="on-dark flex min-h-svh flex-col justify-end bg-charcoal pb-[clamp(4rem,12vh,8rem)] text-ivory">
      <div className="container-x">
        <p className="eyebrow text-ivory/80">404 · Page not found</p>
        <h1 className="mt-6 font-display text-h1">
          Lost <em className="italic">in the olive grove.</em>
        </h1>
        <p className="mt-8 max-w-md text-lead text-ivory/90">
          The page you were looking for has wandered off. Let us walk you back to the house.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-8">
          <Button href="/" tone="light">
            Return home
          </Button>
          <Link href="/#suites" className="text-ui font-medium underline underline-offset-4 hover:no-underline">
            See the suites
          </Link>
        </div>
      </div>
    </main>
  );
}
