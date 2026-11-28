import "./App.css";

import jprImage from "./assets/jpr.jpeg";
import jitLogo from "./assets/jit-logo.jpeg";
import naacLogo from "./assets/naac.jpeg";

function App() {
  return (
    <>
      {/* Header */}
      <header>
        <nav>
          <div className="logo">JIT</div>

          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#call-for-papers">Call for Papers</a></li>
            <li><a href="#paper-submission">Paper Submission</a></li>
            <li><a href="#venue">Venue</a></li>
            <li><a href="#committee">Committee</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>
{/* Hero Section */}
<section
  className="hero home-section"
  id="home"
  style={{
    backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(${jprImage})`,
  }}
>
  <div className="hero-content">

    {/* College Header */}
    <div className="college-header">

      {/* Left Logo */}
      <img
        src={jitLogo}
        alt="JIT Logo"
        className="college-logo left-logo"
      />

      {/* College Name */}
      <div className="college-title">
        <h1>
          <span>JEPPIAAR INSTITUTE OF</span>
          <span>TECHNOLOGY</span>
        </h1>

        <h3 className="college-subtitle">
          (An Autonomous Institution)
        </h3>
      </div>

      {/* Right Logo */}
      <img
        src={naacLogo}
        alt="NAAC Logo"
        className="college-logo right-logo"
      />

    </div>

    <p className="college-address">
      Kunnam Village, Sunguvarchatram, Sriperumbudur Taluk,
      Chennai – 631604
      <br />
      Affiliated to Anna University, Chennai | Approved by AICTE
      <br />
      Accredited by NAAC with 'A+' Grade
    </p>

    <h2 className="conference-name">
      <span className="jit-yellow">JIT</span>
      <span className="star-blue">STAR</span>
      <span className="year-yellow">'27</span>
    </h2>

    <p className="conference-description">
  International Conference on
  <br />
  <strong>
    <span className="white-letter">J</span><span className="blue-letter">oint </span>
    <span className="white-letter">I</span><span className="blue-letter">nnovations and </span>
    <span className="white-letter">T</span><span className="blue-letter">ransformations</span>

    <br />

    <span className="blue-letter">
      for Smart Technologies, Artificial Intelligence and Research
    </span>
  </strong>
</p>

    <div className="conference-info">
      <div className="info-box">
        📅 <strong>28–29 April 2027</strong>
      </div>

      <div className="info-box">
        📍 Jeppiaar Institute of Technology, Chennai
      </div>
    </div>

    <div className="hero-cta">
      <a href="#venue" className="button">Register</a>
    </div>

  </div>
</section>
      {/* About */}
{/* About */}
<section className="about about-section" id="about">

  <h2 className="title">About JITSTAR 2027</h2>

  <div className="about-container">

    <div className="about-highlight-card about-college-card">
      <div className="about-card-header">
        <div className="about-card-icon">🏫</div>
        <h3 className="about-card-title">About the College</h3>
        <div className="about-card-line"></div>
      </div>

      <div className="about-card-body">
        <p>
          Jeppiaar Institute of Technology is a Christian Minority Institution,
          affiliated to Anna University, Chennai, approved by AICTE and
          certified with ISO 9001:2015. It was established in 2011 by our
          Honourable Chairman <strong>Late Col. Dr. Jeppiaar</strong>.
        </p>

        <p>
          The institution is located on a beautiful 12.52-acre green campus at
          Kunnam, Sunguvarchatram, Sriperumbudur, Chennai. The campus promotes
          sustainable living while offering modern laboratories, smart classrooms
          and excellent research facilities.
        </p>

        <p>
          Jeppiaar Institute of Technology functions under the Jeppiaar Remibai
          Educational Trust and continuously works towards innovation,
          industrial collaboration and social responsibility.
        </p>

        <div className="vision about-vision-callout">
          <strong>Vision</strong>

          <p>
            Aspires to provide technical education in futuristic technologies
            with the perspective of innovative, industrial and social
            application for the betterment of humanity.
          </p>
        </div>
      </div>
    </div>

    <div className="about-highlight-card about-conference-card">
      <div className="about-card-header">
        <div className="about-card-icon">🌐</div>
        <h3 className="about-card-title">About the Conference</h3>
        <div className="about-card-line"></div>
      </div>

      <div className="about-card-body conference-card-body">
        <p>
          As we approach a new era of digital transformation, the exponential
          growth in data generation, computational power, and storage capabilities
          is fundamentally reshaping the landscape of Information and Communication
          Technology (ICT). Convergent innovations—spanning Artificial Intelligence
          (AI), Big Data analytics, intelligent automation, and smart sensing—are
          now driving profound shifts across diverse research and engineering
          sectors. From autonomous industrial ecosystems and precision agriculture
          to next-generation healthcare and sustainable urban development, these
          technologies hold the transformative potential to redefine societal norms
          and operational efficiencies.
        </p>

        <p>
          Despite this momentum, critical challenges persist. Issues surrounding
          data veracity, algorithmic bias, interoperability, and scalable deployment
          continue to hinder the development of robust, real-world solutions. It is
          within this context that the International Conference on Joint Innovations
          and Transformations for Smart Technologies, Artificial Intelligence and
          Research (JITSTAR 2027) is being convened.
        </p>

        <p>
          JITSTAR 2027 serves as a premier global platform to showcase pioneering,
          unpublished research that not only confronts these pressing challenges
          but also demonstrates state-of-the-art applications and breakthrough
          technological advancements. The conference seeks to bridge the gap
          between theoretical exploration and practical implementation, with a
          particular focus on:
        </p>

        <h4 className="about-focus-heading">KEY FOCUS AREAS</h4>
        <div className="conference-focus focus-row">
          <div className="focus-item">
            <p>AI & Intelligent Systems</p>
          </div>
          <div className="focus-item">
            <p>Big Data & Edge Computing</p>
          </div>
          <div className="focus-item">
            <p>Autonomous Systems</p>
          </div>
          <div className="focus-item">
            <p>Smart Technologies</p>
          </div>
        </div>

        <div className="conference-objective about-conference-objective">
          <p>
            The primary objective of JITSTAR 2027 is to curate and present
            cutting-edge research innovations and tangible results that advance
            the frontiers of intelligent systems, advanced control methodologies,
            and next-generation ICT applications.
          </p>

          <p>
            By fostering a collaborative environment, the conference aims to unite
            leading researchers, industry practitioners, and policy makers from
            academia and industry alike. Together, we will explore emerging
            frontiers in AI, control techniques, and smart technology integration,
            paving the way for sustainable, intelligent, and transformative
            solutions for the future.
          </p>
        </div>
      </div>
    </div>

  </div>

</section>
    
      {/* Call for Papers */}
      <section id="call-for-papers" className="cfp-section call-for-papers-section">
        <h2 className="title">Call for Papers</h2>

        <div className="cfp-inner">
          <div className="cfp-intro">
            <p>
              We cordially invite researchers, academicians, industry professionals, and research scholars to submit original research articles as well as comprehensive review papers that explore visionary, state-of-the-art, and forward-looking contributions in the domains of smart technologies, artificial intelligence, and transformative research. Submissions should present novel perspectives, innovative ideas, and strong conceptual or empirical foundations with the potential to drive significant future impact across interdisciplinary fields.
            </p>

            <p>
              We particularly encourage high-quality contributions that address emerging challenges and advancements in intelligent data processing, smart control systems, and optimization of dynamic and autonomous systems. Authors are welcome to submit work related to, but not limited to, the following thematic tracks:
            </p>
          </div>

          <div className="cfp-tracks">
            <article className="cfp-track track-1">
              <div className="cfp-track-head">
                <span className="cfp-track-number">TRACK – 1</span>
                <h3 className="cfp-track-title">INTELLIGENT COMPUTING AND DATA-DRIVEN SYSTEMS</h3>
              </div>

              <ul className="cfp-track-list">
                <li>Soft Computing and Computational Intelligence</li>
                <li>Quantum Computing and Quantum Information Processing</li>
                <li>Artificial Neural Networks and Deep Learning Architectures</li>
                <li>Fuzzy Logic Systems and Applications</li>
                <li>Cloud and Edge Computing Paradigms</li>
                <li>Secure Computing and Trust Mechanisms in IoT</li>
                <li>Intelligent E-Learning and Adaptive Educational Systems</li>
                <li>Smart Computing and Pervasive Intelligence</li>
                <li>Big Data Analytics and Predictive Modeling</li>
                <li>Network Security and Cyber Defense Strategies</li>
                <li>Smart Parallel and Distributed Algorithms</li>
                <li>Mobile Communication Networks and Smart Connectivity</li>
                <li>Cyber-Physical Systems and Industrial IoT Platforms</li>
                <li>Information Security and Privacy-Preserving Technologies</li>
              </ul>
            </article>

            <article className="cfp-track track-2">
              <div className="cfp-track-head">
                <span className="cfp-track-number">TRACK – 2</span>
                <h3 className="cfp-track-title">COMMUNICATION, NETWORKING, AND SMART INFRASTRUCTURE</h3>
              </div>

              <ul className="cfp-track-list">
                <li>Grid and Utility Computing Frameworks</li>
                <li>Wireless Sensor Networks and Embedded Sensing</li>
                <li>Smart Cities and Urban Digital Transformation</li>
                <li>Bioinformatics, Systems Biology, and Computational Genomics</li>
                <li>Data Mining, Clustering, and Pattern Recognition</li>
                <li>Genetic Programming and Evolutionary Algorithms</li>
                <li>Control Systems Theory and Networked Control</li>
                <li>Robotic Systems and Simulated Annealing Optimization</li>
                <li>Wireless and Optical Communication Technologies</li>
                <li>Network Protocols, Applications, and Service Architectures</li>
                <li>Satellite and Space-Based Communication Systems</li>
                <li>Emerging Technologies for E-Communication</li>
                <li>Secure Communications and Information Assurance</li>
              </ul>
            </article>

            <article className="cfp-track track-3">
              <div className="cfp-track-head">
                <span className="cfp-track-number">TRACK – 3</span>
                <h3 className="cfp-track-title">HARDWARE, SIGNAL PROCESSING, AND EMBEDDED SYSTEMS</h3>
              </div>

              <ul className="cfp-track-list">
                <li>Signal Processing for Communication Systems</li>
                <li>RF and Wireless Communication Engineering</li>
                <li>FPGA, VLSI, and Reconfigurable Computing Architectures</li>
                <li>Digital and Analog Communication Systems</li>
                <li>MIC, MMIC, MEMS, and NEMS Devices and Applications</li>
                <li>GPS, Remote Sensing, and Geospatial Technologies</li>
                <li>Laser and Free-Space Optical Communication Networks</li>
                <li>Radar and Satellite Communication Systems</li>
                <li>Robotics, Automation, and Intelligent Mechatronics</li>
                <li>Smart Home Automation and Ambient Intelligence</li>
                <li>Control Systems Design and Industrial Applications</li>
                <li>Power Systems, Energy Management, and Smart Grids</li>
                <li>Reconfigurable and Adaptive Computing Systems</li>
              </ul>
            </article>
          </div>
        </div>
      </section>
            {/* Paper Submission */}
<section id="paper-submission" className="submission-section paper-submission-section">
        <h2 className="title">Paper Submission</h2>

        <div className="submission-intro-card">
          <h3>Submit Your Research Paper</h3>

          <p>
            The JITSTAR'27 invites Academicians/ Researchers/ Industrialists/ Students for submitting their novel, previously unpublished and high-quality research papers. Kindly note that the submissions are not limited to the topics mentioned in the conference.
          </p>

          <p>
            All papers that confirm submission guidelines will be double-blind peer-reviewed and evaluated based on its research novelty, technical and/or research content, correctness, relevance to conference, contributions, and readability. Acceptance of papers will be only communicated to authors by their email. The authors of the accepted papers will be allowed to make corrections in accordance with the suggestions of the reviewers and submit final camera-ready papers within the stipulated deadline.
          </p>
        </div>

        <div className="submission-deadline-block">
          <p className="submission-deadline-note">
            A full paper must be submitted before the deadline mentioned in conference Homepage.
          </p>

          <div className="deadline-grid">
            <article className="deadline-card">
              <div className="deadline-icon">📅</div>
              <p className="deadline-label">Full Paper Submission Starts</p>
              <p className="deadline-date">25.02.2027</p>
            </article>

            <article className="deadline-card">
              <div className="deadline-icon">📅</div>
              <p className="deadline-label">Notification of Acceptance</p>
              <p className="deadline-date">31.03.2027</p>
            </article>

            <article className="deadline-card">
              <div className="deadline-icon">📅</div>
              <p className="deadline-label">Final Paper Submission</p>
              <p className="deadline-date">20.04.2027</p>
            </article>
          </div>
        </div>

        <div className="submission-general-card">
          <h3>General Information</h3>

          <ul>
            <li>
              <span className="list-icon">✓</span>
              <span className="list-text">The novel unpublished research articles having maximum length <strong className="highlight">5 pages</strong> are invited for presentation/publication in the conference proceedings.</span>
            </li>
            <li>
              <span className="list-icon">✓</span>
              <span className="list-text">Kindly ensure that your paper is formatted as per Template (not exceeding <strong className="highlight">5 pages</strong>).</span>
            </li>
            <li>
              <span className="list-icon">✓</span>
              <span className="list-text">The number of authors should not exceed <strong className="highlight">6 authors</strong>. If exceeds, the corresponding author should clearly state the contribution of every author to the submitted research work.</span>
            </li>
            <li>
              <span className="list-icon">✓</span>
              <span className="list-text">All submissions will be peer-reviewed by experts based on its research significance, novelty and clarity.</span>
            </li>
            <li>
              <span className="list-icon">✓</span>
              <span className="list-text">The papers that include original content with novel research results or successful applications will be considered for publication.</span>
            </li>
            <li>
              <span className="list-icon">✓</span>
              <span className="list-text">The committee normally reaches its decision via Email. All papers must be submitted in <strong className="highlight">English</strong>.</span>
            </li>
            <li>
              <span className="list-icon">✓</span>
              <span className="list-text">Please submit the publishing agreement and final paper only if the submitted is officially accepted by the committee and you are <strong className="highlight">FULLY registered</strong> for the conference after paying the registration fee.</span>
            </li>
          </ul>
        </div>

        <div className="submission-policy-card">
          <div className="policy-card-content">
            <h3>Plagiarism Policy</h3>

            <ul>
              <li>
                <span className="list-icon">✓</span>
                The paper prior to submission should be checked for plagiarism from licensed plagiarism software.
              </li>
              <li>
                <span className="list-icon">✓</span>
                The overall similarity content should not exceed <strong className="highlight">5%</strong>.
              </li>
              <li>
                <span className="list-icon">✓</span>
                Any kind of self-plagiarism or plagiarism from the work(s) of others should be avoided in an article. If you use a model/concept/figure/table/data/conclusive comment from a previously published work in your paper, you must properly cite the source work.
              </li>
              <li>
                <span className="list-icon">✓</span>
                If you are using any copyrighted material, a prior permission should be taken from the copyright holder.
              </li>
            </ul>
          </div>
        </div>

        <div className="submission-ethics-card">
          <div className="ethics-card-header">
            <h3>Author Ethics</h3>
          </div>

          <div className="ethics-grid">
            <a
              className="ethics-link"
              href="https://conferences.ieeeauthorcenter.ieee.org/author-ethics/ethical-requirements"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="ethics-link-icon">📄</div>
              <div>
                <h4>IEEE Author Ethics</h4>
                <p>Review ethical requirements for IEEE authors.</p>
              </div>
            </a>

            <a
              className="ethics-link"
              href="https://www.ieee.org/publications/rights/plagiarism/plagiarism.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="ethics-link-icon">📄</div>
              <div>
                <h4>IEEE Policy on Plagiarism</h4>
                <p>Read IEEE guidelines on plagiarism and publication ethics.</p>
              </div>
            </a>

            <a
              className="ethics-link"
              href="https://www.ieee.org/publications/rights/multi-sub-guidelines-intro.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="ethics-link-icon">📄</div>
              <div>
                <h4>IEEE Policy on Double Submission</h4>
                <p>Understand IEEE policy on multiple submissions.</p>
              </div>
            </a>

            <a
              className="ethics-link"
              href="https://www.ieee.org/conferences/publishing/templates.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="ethics-link-icon">📄</div>
              <div>
                <h4>IEEE Template</h4>
                <p>Download the official IEEE conference paper template.</p>
              </div>
            </a>
          </div>
        </div>

        <div className="submission-cta-card">
          <div>
            <h3>Ready to Submit Your Research?</h3>
            <p>
              Prepare your original research paper according to the submission guidelines and submit it before the deadline.
            </p>
          </div>

          <a href="#" className="button cta-button">
            Submit Your Paper
          </a>
        </div>
      </section>

      {/* Important Dates */}
      <section className="dates">
        <h2 className="title white">Important Dates</h2>

        <div className="date-grid">
          <div className="date-box">
            <h3>Paper Submission</h3>
            <p>10 January 2026</p>
          </div>

          <div className="date-box">
            <h3>Acceptance Notification</h3>
            <p>15 February 2026</p>
          </div>

          <div className="date-box">
            <h3>Camera Ready Paper</h3>
            <p>05 March 2026</p>
          </div>

          <div className="date-box">
            <h3>Conference Date</h3>
            <p>25–27 March 2026</p>
          </div>
        </div>
      </section>

      <section className="venue venue-section" id="venue">
        <h2 className="title">Venue</h2>

        <div className="venue-card">
          

          <h3>Jeppiaar Institute of Technology</h3>

          <p className="venue-subtitle">
            (An Autonomous Institution)
          </p>

          <div className="venue-details">
            <p>
              Kunnam, Sunguvarchatram, Sriperumbudur (TK),
              <br />
              Chennai - 631 604
            </p>

            <p>
              <strong>Ph. Office:</strong> 044 - 2715 9000
            </p>

            <p>
              <strong>Website:</strong>{" "}
              <a
                href="http://www.Jeppiaarinstitute.org"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.Jeppiaarinstitute.org
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Committee */}
      <section id="committee" className="committee-section">
        <div className="committee-header">
          <h2>Organizing Committee</h2>
          <p className="committee-subtitle">Meet the distinguished leaders and experts guiding JITSTAR 2027</p>
        </div>

        {/* Chief Patron (featured) */}
        <div className="committee-group committee-featured-group">
          <div className="committee-card committee-featured">
            <div className="committee-card-top">
              <div className="committee-h1">CHIEF PATRON</div>
            </div>
            <h3 className="committee-name">Dr. N. MARIE WILSON, B.Tech., M.B.A., Ph.D.</h3>
            <div className="committee-role">Chairman, Jeppiaar Institute of Technology</div>
            <div className="committee-organization">Jeppiaar Institute of Technology</div>
          </div>
        </div>

        {/* Patrons */}
        <div className="committee-group patrons-group">
          <div className="committee-card">
            <div className="committee-card-top">
              <div className="committee-h1">PATRON</div>
            </div>
            <h3 className="committee-name">Dr. J. VENU GOPALA KRISHNAN, M.Tech., FIE., Ph.D.</h3>
            <div className="committee-role">Principal</div>
            <div className="committee-organization">Jeppiaar Institute of Technology</div>
          </div>

          <div className="committee-card">
            <div className="committee-card-top">
              <div className="committee-h1">PATRON</div>
            </div>
            <h3 className="committee-name">Dr. P. SAKTHIVEL, M.E., Ph.D.</h3>
            <div className="committee-role">Chairman, IEEE Madras Section</div>
            <div className="committee-organization">Chennai, India</div>
          </div>
        </div>

        {/* Co-Patron & Conference Chair */}
        <div className="committee-group twin-group">
          <div className="committee-card">
            <div className="committee-card-top">
              <div className="committee-h1">GENERAL CHAIR</div>
            </div>
            <h3 className="committee-name">Dr. S. SHENBAGA EZHIL, M.Sc., M.Phil., Ph.D.</h3>
            <div className="committee-role">Professor & IQAC Director, Department of Mathematics</div>
            <div className="committee-organization">Jeppiaar Institute of Technology</div>
          </div>

          <div className="committee-card">
            <div className="committee-card-top">
              <div className="committee-h1">CONFERENCE CHAIR</div>
            </div>
            <h3 className="committee-name">Dr. D. PAULRAJ, M.E., Ph.D.</h3>
            <div className="committee-role">Professor, Dept. of CSE & Dean - Research & Development</div>
            <div className="committee-organization">Jeppiaar Institute of Technology</div>
          </div>
        </div>


        {/* International Committee Members */}
        <div className="committee-subsection">
          <h3 className="committee-subsection-title">INTERNATIONAL COMMITTEE MEMBERS</h3>
          <div className="committee-members-grid">
            <div className="committee-member-card">
              <h4 className="committee-member-name">Dr. Celestine Iwendi</h4>
              <div className="committee-member-role">Fellow Higher Education Academy, UK</div>
              <p>Associate Professor, Bangor College of Central South University of Forestry and Technology, China</p>
            </div>
            <div className="committee-member-card">
              <h4 className="committee-member-name">Dr. Krishnadas Nanath</h4>
              <div className="committee-member-role">Associate Professor in Data Science, Corporate Trainer and Data Analytics Consultant, Middlesex University, Dubai</div>
            </div>
            <div className="committee-member-card">
              <h4 className="committee-member-name">Dr. Ashish Seth</h4>
              <div className="committee-member-role">Professor at School of Global Convergence Studies, INHA University, South Korea</div>
            </div>
            <div className="committee-member-card">
              <h4 className="committee-member-name">Dr. Yong Wang</h4>
              <div className="committee-member-role">Assistant Professor, Department of Systems Science & Industrial Engineering, Thomas J. Watson College of Engineering and Applied Science, State University of New York at Binghamton, New York, USA</div>
            </div>
            <div className="committee-member-card">
              <h4 className="committee-member-name">Dr. Naresh Chand</h4>
              <div className="committee-member-role">Life Fellow IEEE, Associate Vice President, Chapter Relations, IEEE Photonics Society, New Jersey, USA</div>
            </div>
            <div className="committee-member-card">
              <h4 className="committee-member-name">Dr. Ahmad Asari Sulaiman</h4>
              <div className="committee-member-role">Professor, Universiti Teknologi MARA (UITM), Malaysia</div>
            </div>
            <div className="committee-member-card">
              <h4 className="committee-member-name">Prof. Dr. Kemal Polat</h4>
              <div className="committee-member-role">Senior IEEE Member</div>
              <p>The Head of the Department of Electrical and Electronics Engineering, Bolu Abant Izzet Baysal University, Turkiye</p>
            </div>
            <div className="committee-member-card">
              <h4 className="committee-member-name">Dr. Ari Happonen</h4>
              <div className="committee-member-role">Associate Professor</div>
              <p>Software Engineering, LUT School of Engineering Sciences, Lappeenranta, Finland</p>
            </div>
          </div>
        </div>

        <div className="committee-subsection">
          <h3 className="committee-subsection-title">NATIONAL COMMITTEE MEMBERS</h3>
          <div className="committee-members-grid">
            <div className="committee-member-card">
              <h4 className="committee-member-name">Dr. P. Sakthivel</h4>
              <div className="committee-member-role">Chairman, IEEE Madras Section</div>
            </div>
            <div className="committee-member-card">
              <h4 className="committee-member-name">Dr. S. Radha</h4>
              <div className="committee-member-role">Secretary, IEEE Madras Section</div>
            </div>
            <div className="committee-member-card">
              <h4 className="committee-member-name">Dr. S. Brindha</h4>
              <div className="committee-member-role">Treasurer, IEEE Madras Section</div>
            </div>
            <div className="committee-member-card">
              <h4 className="committee-member-name">Dr. V. Nagarajan</h4>
              <div className="committee-member-role">Conference Committee Member, Madras Section</div>
            </div>
            <div className="committee-member-card">
              <h4 className="committee-member-name">Dr. N. Venkateswaran</h4>
              <div className="committee-member-role">Professor, Dept. of ECE, Sivasubramaniya Nadar College of Engineering, Chennai</div>
            </div>
            <div className="committee-member-card">
              <h4 className="committee-member-name">Dr. S. Raghavan</h4>
              <div className="committee-member-role">Professor (HAG), Retd. Dept. of ECE, N.I.T., Tiruchirappalli</div>
            </div>
            <div className="committee-member-card">
              <h4 className="committee-member-name">Dr. J. Klutto Milleth</h4>
              <div className="committee-member-role">Chief Technologist, CEWiT, IIT-Chennai</div>
            </div>
            <div className="committee-member-card">
              <h4 className="committee-member-name">Dr. E. Arun</h4>
              <div className="committee-member-role">Dean (Research) & Prof. CSE</div>
              <p>UKF College of Engineering and Technology (Autonomous), Kollam, Kerala</p>
            </div>
            <div className="committee-member-card">
              <h4 className="committee-member-name">Dr. M.D. Selvaraj</h4>
              <div className="committee-member-role">Associate Professor, Department of ECE, IIITDM Kancheepuram, Chennai</div>
            </div>
            <div className="committee-member-card">
              <h4 className="committee-member-name">Dr. Babu Raj E</h4>
              <div className="committee-member-role">Associate Professor, Department of Computer Science Engineering, Christ University, Bangalore</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="contact contact-section" id="contact">

        <h2 className="title">Contact Us</h2>

        <form>

            <input
                type="text"
                placeholder="Your Name"
            />

            <input
                type="email"
                placeholder="Your Email"
            />

            <textarea
                placeholder="Your Message"
            ></textarea>

            <button type="submit">
                Send Message
            </button>

        </form>

      </section>

      {/* Footer */}
      <footer>
        <h2>JIT IEEE ICET 2027</h2>

        <p>
          © 2027 IEEE International Conference on Emerging Technologies.
          All Rights Reserved.
        </p>
      </footer>
    </>
  );
}

export default App;