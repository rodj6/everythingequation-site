import Link from "next/link"
import { paperVCoverage } from "@/lib/arithmetic-publications"

export default function ArithmeticFeature(){
 const complete = paperVCoverage.uncompiledCount === 0
 return <section className="lit my-14 grid items-center gap-8 px-5 py-9 sm:px-10 md:grid-cols-[1fr_38%] md:py-12" aria-label="Arithmetic geometry">
   <div>
    <p className="section-label">{complete ? "Arithmetic geometry · Complete six-paper programme (Flagship VI & Papers I–V live)" : "Arithmetic geometry · Six-paper programme (Flagship VI & I–IV live; Paper V main body & archives live)"}</p>
    <h2 className="mt-4 font-serif text-4xl leading-[1.05] sm:text-5xl">The Arithmetic Behind the Shadows</h2>
    <p className="mt-4 max-w-xl leading-relaxed text-mute">Start with Paper VI (Hexagon v1, 117 pp) for the unified integral-image picture, prime returns and arithmetic motion, backed by Papers I–IV on site, eight interactive labs, and {complete ? `the complete ${paperVCoverage.totalCount}-unit web edition of Paper V's 3,480-page monograph alongside full PDF and source archives` : `Paper V's 3,480-page monograph (${paperVCoverage.compiledCount} of ${paperVCoverage.totalCount} reader units compiled and indexed alongside full PDF and source archives)`}.</p>
    <Link className="mt-5 inline-block font-medium text-glow hover:underline" href="/arithmetic">Explore the six-paper arithmetic programme →</Link>
    <div className="mt-6 max-w-xl border-t border-edge pt-5">
     <h3 className="font-serif text-2xl"><Link className="text-glow hover:underline" href="/arithmetic/observatory">Enter the Arithmetic Observatory →</Link></h3>
     <p className="mt-2 leading-relaxed text-mute">Why do 13 and 29 look identical at first? <Link className="text-glow hover:underline" href="/arithmetic/observatory/residues?a=13&b=29&p=2&k=4">Follow their binary digits</Link> until the paths separate. Ten instruments take you from divisors to tensors, each with a route into the papers.</p>
     <p className="mt-3 leading-relaxed text-mute">From Signs · <Link className="text-glow hover:underline" href="/arithmetic/two-geometries">Two Geometries of Arithmetic Sign Classes</Link> opens the Observatory research series. Explore how eight classes form a Euclidean simplex under one distance and fail the Euclidean test under another.</p>
    </div>
   </div>
   <img alt="" width="594" height="594" loading="lazy" decoding="async" src="/arithmetic-dial.webp" className="mx-auto w-full max-w-[19rem] md:max-w-md" style={{filter:"drop-shadow(1.4rem 2.2rem 1.5rem rgb(0 0 0/.75)) drop-shadow(-.8rem 1rem 1.8rem rgb(50 140 170/.22))"}}/>
 </section>
}
