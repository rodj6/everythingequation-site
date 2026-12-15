import Link from "next/link"

export default function ArithmeticFeature(){
 return <section className="my-10 grid items-center gap-6 border-y border-edge bg-[#090b0e] px-5 py-7 sm:px-9 md:grid-cols-[1fr_32%]" aria-label="Arithmetic geometry">
   <div>
    <p className="section-label">Arithmetic geometry · Three preprints</p>
    <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">The Arithmetic Behind the Shadows</h2>
    <p className="mt-4 max-w-xl leading-relaxed text-mute">Can a test at one prime decide an inequality involving every prime? Follow the proof, compare two entropy bounds and change what a Gaussian measurement reveals.</p>
    <Link className="mt-5 inline-block font-medium text-glow hover:underline" href="/arithmetic">Explore the arithmetic programme →</Link>
   </div>
   <img alt="" width="594" height="594" loading="lazy" decoding="async" src="/arithmetic-dial.webp" className="mx-auto hidden w-full max-w-xs md:block"/>
 </section>
}
