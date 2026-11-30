import { CIRCLE_GIVE_URL, CIRCLE_WALL_URL, getCircleCounts } from "@/lib/circle";
import { CONCLAVE_DATE_LABEL } from "@/lib/conclave";

/**
 * The 1911 Circle call-to-action: $19.11/month toward 2028 Grand Conclave
 * programming. Links out to 1911circle.com and shows the live member count
 * (refreshed every 10 minutes; hidden if the Circle site can't be reached).
 */
export default async function CircleCTA() {
  const counts = await getCircleCounts();
  const pct = counts ? Math.min(100, Math.round((counts.members / counts.goal) * 100)) : 0;

  return (
    <section className="section-omega bg-white" id="1911-circle">
      <div className="container-omega">
        <div className="relative overflow-hidden rounded-3xl bg-regalia-gradient p-10 sm:p-14 shadow-regalia">
          <div
            className="absolute -right-16 -bottom-20 font-display text-[12rem] leading-none text-white/[0.05] select-none pointer-events-none"
            aria-hidden
          >
            1911
          </div>
          <div className="relative grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-5">
              <span className="eyebrow !text-omega-gold">
                GivingTuesday · Conclave 2028
              </span>
              <h2 className="heading-section !text-white">
                Join the 1911 Circle.
              </h2>
              <p className="font-sans text-base leading-relaxed text-white/85 max-w-2xl">
                Give <strong className="text-white">$19.11 a month</strong>, less
                than 65 cents a day, toward programming for the 86th Grand
                Conclave in Chicago. Open to Brothers, family, friends and
                neighbors. Brothers who start in December go on the Founders
                Wall.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={CIRCLE_GIVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                  aria-label="Join the 1911 Circle (opens 1911circle.com in a new tab)"
                >
                  Join the 1911 Circle
                </a>
                <a
                  href={CIRCLE_WALL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn border border-white/40 text-white hover:bg-white hover:text-omega-purple-dark"
                  aria-label="See the Founders Wall (opens 1911circle.com in a new tab)"
                >
                  See the Founders Wall
                </a>
              </div>
            </div>
            <div className="lg:col-span-4">
              <div className="rounded-2xl bg-white/10 backdrop-blur p-6 ring-1 ring-white/15">
                <p className="font-display text-5xl font-semibold tracking-regalia leading-none text-white">
                  $19.11
                </p>
                <p className="mt-1 font-sans text-sm text-white/75">a month</p>
                {counts && counts.members > 0 && (
                  <>
                    <div className="mt-5 h-2 rounded-full bg-white/15 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gilded-gradient"
                        style={{ width: `${Math.max(pct, 3)}%` }}
                      />
                    </div>
                    <p className="mt-2 font-sans text-sm text-white/80">
                      {counts.members} member{counts.members === 1 ? "" : "s"} ·
                      goal {counts.goal}
                    </p>
                  </>
                )}
                <div className="mt-4 h-px bg-white/15" />
                <p className="font-sans text-sm text-white/70 mt-4">
                  {CONCLAVE_DATE_LABEL} · Chicago
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
