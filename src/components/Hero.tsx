import { ArrowDown, ArrowUpRight } from 'lucide-react';

export const Hero = () => (
  <section id="home">
    <div className="intro max-w-6xl mx-auto">
      <div>
        <p className="discipline">Cybersecurity &nbsp; / &nbsp; Networking &nbsp; / &nbsp; DevSecOps</p>
        <h1>Rajab Shahzad</h1>
        <p className="story">
          At CALX, I tested networks, hardened Linux servers and wrote reports
          that helped people outside IT understand what to fix first.
        </p>
        <p className="story">
          I graduated from Curtin University Dubai with High Distinction in IT.
          I&rsquo;m looking for roles in cybersecurity, networking and IT.
        </p>
        <div className="actions">
          <a href="#experience">View experience <ArrowDown size={17} /></a>
          <a href="#lab">Security Lab <ArrowDown size={17} /></a>
        </div>
      </div>
      <figure>
        <img src="/iftar.webp" alt="Students gathered in the Dubai desert at sunset" fetchPriority="high" />
        <figcaption>
          <a href="#events">Desert Iftar <ArrowUpRight size={15} /></a>
          <span>March 2025</span>
        </figcaption>
        <p>I co-led this student gathering with REVV and CurtinLife.</p>
      </figure>
    </div>
  </section>
);
