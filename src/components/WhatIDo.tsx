import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };
  useEffect(() => {
    if (ScrollTrigger.isTouch) {
      containerRef.current.forEach((container) => {
        if (container) {
          container.classList.remove("what-noTouch");
          container.addEventListener("click", () => handleClick(container));
        }
      });
    }
    return () => {
      containerRef.current.forEach((container) => {
        if (container) {
          container.removeEventListener("click", () => handleClick(container));
        }
      });
    };
  }, []);
  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in glass-layout">
          <div
            className="what-content what-noTouch glass-card"
            ref={(el) => setRef(el, 0)}
          >
            <div className="what-content-in">
              <h3>FULL-STACK DEVELOPMENT</h3>
              <h4>Building Performant Web Apps</h4>
              <p>
                Developing end-to-end web applications with a focus on modern tooling, responsive design, and robust backend architecture.
              </p>
              <h5>Skillset & tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">React</div>
                <div className="what-tags">Node.js</div>
                <div className="what-tags">Databases</div>
                <div className="what-tags">REST APIs</div>
                <div className="what-tags">Cloud Infra</div>
                <div className="what-tags">DevOps</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
          <div
            className="what-content what-noTouch glass-card"
            ref={(el) => setRef(el, 1)}
          >
            <div className="what-content-in">
              <h3>APP DEVELOPMENT</h3>
              <h4>Mobile First Experiences</h4>
              <p>
                Creating high-fidelity mobile applications with complex UI components and smooth animations using cross-platform and native technologies.
              </p>
              <h5>Skillset & tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">Flutter</div>
                <div className="what-tags">Swift</div>
                <div className="what-tags">iOS Development</div>
                <div className="what-tags">UI/UX Design</div>
                <div className="what-tags">Hardware Integration</div>
                <div className="what-tags">ESP32</div>
                <div className="what-tags">IoT</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);

    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}
