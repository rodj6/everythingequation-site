import Link from "next/link"
import { paperVCoverage } from "@/lib/arithmetic-publications"

export default function ArithmeticFeature(){
 const complete = paperVCoverage.uncompiledCount === 0
 return <section className="my-10 grid items-center gap-6 border-y border-edge bg-[#090b0e] px-5 py-7 sm:px-9 md:grid-cols-[1fr_32%]" aria-label="Arithmetic geometry">
   <div>
    <p className="section-label">{complete ? "Arithmetic geometry · Complete six-paper programme (Flagship VI & Papers I–V live)" : "Arithmetic geometry · Six-paper programme (Flagship VI & I–IV live; Paper V main body & archives live)"}</p>
    <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">The Arithmetic Behind the Shadows</h2>
    <p className="mt-4 max-w-xl leading-relaxed text-mute">Start with Paper VI (Hexagon v1, 117 pp) for the unified integral-image picture, prime returns and arithmetic motion, backed by Papers I–IV on site, eight interactive labs, and {complete ? `the complete ${paperVCoverage.totalCount}-unit web edition of Paper V's 3,480-page monograph alongside full PDF and source archives` : `Paper V's 3,480-page monograph (${paperVCoverage.compiledCount} of ${paperVCoverage.totalCount} reader units compiled and indexed alongside full PDF and source archives)`}.</p>
    <Link className="mt-5 inline-block font-medium text-glow hover:underline" href="/arithmetic">Explore the six-paper arithmetic programme →</Link>
    <div className="mt-6 max-w-xl border-t border-edge pt-5">
     <h3 className="font-serif text-2xl"><Link className="text-glow hover:underline" href="/arithmetic/observatory">Enter the Arithmetic Observatory →</Link></h3>
     <p className="mt-2 leading-relaxed text-mute">Why do 13 and 29 look identical at first? <Link className="text-glow hover:underline" href="/arithmetic/observatory/residues?a=13&b=29&p=2&k=4">Follow their binary digits</Link> until the paths separate. Ten instruments take you from divisors to tensors, each with a route into the papers.</p>
    </div>
   </div>
   <img alt="" width="594" height="594" loading="lazy" decoding="async" src="/arithmetic-dial.webp" className="mx-auto hidden w-full max-w-xs md:block"/>
 </section>
}
