import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Volunteer Lead</h4>
                <h5>GDG Kanpur</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Leading the GDG Kanpur Volunteer Team and coordinating community initiatives to empower developers across the city.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Organizer</h4>
                <h5>College Coding Club</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Organizing technical sessions and guiding peers in building functional applications, focusing on project-first learning methodologies.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Student</h4>
                <h5>AKTU</h5>
              </div>
              <h3>2023–27</h3>
            </div>
            <p>
              Pursuing a B.Tech in Computer Science & Engineering. Working with diverse tech stacks, including iOS development with Swift, cloud infrastructure, and DevOps.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
