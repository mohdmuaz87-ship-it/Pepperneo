import { getBrandName } from "@/lib/facts";
import { RipeningLine } from "@/components/RipeningLine";

/**
 * Step 1 foundation shell only. Marketing page bodies land in Step 2.
 */
export default function Home() {
  const brand = getBrandName();

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 lg:px-6 lg:py-24">
      <div className="mb-6">
        <RipeningLine size="md" />
      </div>
      <h1 className="font-heading max-w-[20ch] text-4xl text-ink lg:text-5xl">
        {brand}
      </h1>
      <p className="mt-4 max-w-[65ch] text-lg text-ink/80">
        Foundation is in place. Launch pages will follow in the next build step.
      </p>
    </div>
  );
}
