import { ArrowRight, ArrowUpRight } from 'lucide-react';

export const Hero = () => (
  <section id="home" aria-labelledby="hero-name">
    <div className="intro max-w-6xl mx-auto">
      <div>
        <p className="discipline"><span>Cybersecurity</span><span>Networking</span><span>DevSecOps</span></p>
        <h1 id="hero-name">Rajab Shahzad</h1>
        <p className="lede">
          At CALX, I tested networks, hardened Linux servers and wrote reports
          that helped people outside IT understand what to fix first.
        </p>
        <p className="story">
          I graduated from Curtin University Dubai with High Distinction in IT.
          I&rsquo;m looking for roles in cybersecurity, networking and IT.
        </p>
        <div className="actions">
          <a className="btn btn-primary" href="#experience">View experience <ArrowRight size={16} aria-hidden="true" /></a>
          <a className="btn" href="https://rajab-soc.vercel.app/" target="_blank" rel="noopener noreferrer">Security portfolio<span className="sr-only"> (opens in a new tab)</span></a>
          <a className="btn" href="https://www.linkedin.com/in/rajab-shahzad/" target="_blank" rel="noopener noreferrer">
            LinkedIn <ArrowUpRight size={15} aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
        <dl className="facts">
          <div><dt>Degree</dt><dd>BSc IT, High Distinction</dd></div>
          <div><dt>Certifications</dt><dd>3 &times; Cisco CCNA</dd></div>
          <div><dt>Most recent</dt><dd>Security work at CALX</dd></div>
        </dl>
      </div>
      <figure>
        <img src="/iftar.webp" alt="Students gathered in the Dubai desert at sunset" width="960" height="720" fetchPriority="high" />
        <figcaption>
          <a href="#events">Desert Iftar, March 2025</a>
          <span>Co-led with REVV and CurtinLife</span>
        </figcaption>
      </figure>
    </div>
  </section>
);
