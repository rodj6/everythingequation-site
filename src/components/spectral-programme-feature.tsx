import Link from 'next/link';
import { shadeStyle } from '@/components/face';
import { gravityHub, spectralHub } from '@/config/paper-integrations';

export default function SpectralProgrammeFeature() {
  return (
    <section className="pi-feature" aria-labelledby="spectral-programme-heading">
      <div className="pi-feature-heading">
        <p className="section-label">New research · November 2026</p>
        <h2 id="spectral-programme-heading">From carrier dynamics to Einstein gravity.</h2>
        <p>Follow the operator that links coherence to dissipation, or six gravity and holography studies that show what specific preparations and readouts recover.</p>
      </div>
      <div className="pi-cards">
        <Link data-shade="work" style={shadeStyle(spectralHub)} className="pi-card" href={spectralHub} prefetch={false}>
          <span className="section-label">The Atlas field · Seven full articles</span>
          <h3>One carrier. Two linked responses.</h3>
          <p>Start with the Canonical Spectral-Curvature Field. Trace the spectral signatures back to their sources, then follow a carrier through adaptation, sustained forcing, bistability and delayed switching.</p>
          <span className="pi-card-action">Explore CSCF and spectral carriers →</span>
        </Link>
        <Link data-shade="work" style={shadeStyle(gravityHub)} className="pi-card" href={gravityHub} prefetch={false}>
          <span className="section-label">The Atlas gravity sector · Six reading editions</span>
          <h3>From transport to holographic readouts.</h3>
          <p>Follow the transport, thermodynamic and holographic results. See why a perturbation invisible to fixed-slice balls at first order registers at second order.</p>
          <span className="pi-card-action">Explore gravity and holography →</span>
        </Link>
      </div>
    </section>
  );
}
