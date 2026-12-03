import React, { useState, useEffect } from 'react';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';
import { Typewriter } from 'react-simple-typewriter';
import profile from '../Assest/DEGREE_IMAGE_2.png';
import { Link } from 'react-router-dom';

const ProfileCard = () => {
  const [showAbout, setShowAbout] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const styles = {
    container: {
      display: 'flex',
      flexDirection: isMobile ? 'column' : 'row',
      justifyContent: 'space-between',
      alignItems: isMobile ? 'center' : 'center',
      padding: isMobile ? '10px 15px' : '80px',
      minHeight: '100vh',
      backgroundColor: '#000',
      color: '#64ffda',
      fontFamily: 'Segoe UI, sans-serif',
    },
    left: {
      flex: 1,
      maxWidth: isMobile ? '100%' : '50%',
      textAlign: isMobile ? 'center' : 'left',
      marginBottom: isMobile ? '40px' : '0',
    },
    h1: {
      fontSize: isMobile ? '2.2rem' : '3rem',
      margin: 0,
    },
    h2: {
      fontSize: isMobile ? '1.4rem' : '2rem',
      marginTop: '10px',
    },
    highlight: { color: '#00fff7' },
    description: {
      marginTop: '20px',
      color: '#ccc',
      fontSize: isMobile ? '1rem' : '1.1rem',
      lineHeight: 1.5,
    },
    socialIcons: {
      marginTop: '30px',
      display: 'flex',
      justifyContent: isMobile ? 'center' : 'flex-start',
      gap: '20px',
      fontSize: isMobile ? '1.5rem' : '1.8rem',
    },
    iconLink: { color: '#64ffda', transition: '0.3s' },
    buttonGroup: {
      marginTop: '30px',
      display: 'flex',
      justifyContent: isMobile ? 'center' : 'flex-start',
      gap: '20px',
      flexWrap: 'wrap',
    },
    button: {
      padding: isMobile ? '10px 20px' : '12px 30px',
      fontSize: isMobile ? '0.9rem' : '1rem',
      borderRadius: '10px',
      border: '2px solid #64ffda',
      backgroundColor: 'transparent',
      color: '#64ffda',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      minWidth: '100px',
    },
    right: {
      flex: 1,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      maxWidth: isMobile ? '100%' : '50%',
    },
    profileGlow: {
      width: isMobile ? '200px' : '280px',
      height: isMobile ? '200px' : '280px',
      borderRadius: '50%',
      background: 'radial-gradient(circle, #64ffda44, #000)',
      boxShadow: '0 0 60px #64ffda88',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
    },
    profileImg: {
      width: isMobile ? '160px' : '220px',
      height: isMobile ? '160px' : '220px',
      borderRadius: '50%',
      border: '5px solid #64ffda',
      objectFit: 'cover',
    },
  };
const overlayStyle = {
  position: 'fixed',
  top: 0, left: 0, right: 0, bottom: 0,
  backgroundColor: 'rgba(10, 10, 30, 0.9)',  // Darker and slightly bluish overlay for mood
  zIndex: 999,
  backdropFilter: 'blur(6px)',  // Adds glassmorphism effect
};

const modalStyle = {
  position: 'fixed',
  top: '50%', left: '50%',
  transform: 'translate(-50%, -50%)',
  background: 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)', // Dark blue-green gradient
  color: '#e0f7fa', // Soft cyan for contrast
  padding: '40px 35px',
  borderRadius: '20px',
  boxShadow: '0 10px 40px rgba(0, 150, 136, 0.7)',  // Teal-ish shadow glow
  maxWidth: '700px',
  width: '95%',
  maxHeight: '85vh',
  overflowY: 'auto',
  fontFamily: "'Poppins', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  zIndex: 1000,
  border: '2px solid #00bcd4',  // Bright cyan border for emphasis
  animation: 'modalFadeIn 0.4s ease forwards',
};

const closeBtnStyle = {
  position: 'absolute',
  top: '15px',
  right: '20px',
  background: 'transparent',
  border: 'none',
  fontSize: '2.4rem',
  color: '#00bcd4',
  cursor: 'pointer',
  transition: 'color 0.3s ease',
};

const containerStyle = {
  textAlign: 'justify',
  fontSize: '1.15rem',
  lineHeight: '1.8',
  letterSpacing: '0.03em',
};

const headingStyle = {
  fontSize: '2.6rem',
  textAlign: 'center',
  marginBottom: '25px',
  fontWeight: '900',
  background: 'linear-gradient(90deg, #00bcd4, #8e24aa)', // cyan to purple gradient
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  userSelect: 'none',
  textShadow: '0 2px 8px rgba(0, 188, 212, 0.6)',
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
};

const highlightStyle = {
  color: '#4db6ac', // pastel teal
  fontWeight: '600',
  textShadow: '0 0 4px #4db6ac88', // subtle glow with transparency
};


const textStyle = {
  fontSize: '1.2rem',
  lineHeight: '1.85',
  marginBottom: '30px',
  color: '#b2dfdb', // softer teal/cyan for readability
  fontWeight: '500',
  fontStyle: 'italic',
  letterSpacing: '0.02em',
  borderLeft: '4px solid #00bcd4',
  paddingLeft: '12px',

  };

  const Modal = ({ show, onClose, children }) => {
    if (!show) return null;
    return (
      <>
        <div style={overlayStyle} onClick={onClose} />
        <div style={modalStyle} role="dialog" aria-modal="true">
          <button onClick={onClose} style={closeBtnStyle} aria-label="Close modal">&times;</button>
          <div>{children}</div>
        </div>
      </>
    );
  };
const AboutContent = () => (
  <div
  style={{
    backgroundColor: '#000',
    padding: '35px',
    borderRadius: '12px',
    boxShadow: '0 0 20px rgba(0, 229, 255, 0.3)',
    color: '#fff',
    fontSize: '1.05rem',
    lineHeight: '1.8',
    letterSpacing: '0.02em',
    width: '100%',
    textAlign: 'left',     // <-- Add this
  }}
>
    <h3
      style={{
        fontSize: '2.2rem',
        textAlign: 'center',
        marginBottom: '30px',
        fontWeight: '700',
        color: '#fff',
        textShadow: '0px 0px 6px rgba(0,229,255,0.6)',
      }}
    >
      About Me
    </h3>

    {/* Profile */}
    <h4 style={{ color: "#00e5ff", marginBottom: "10px" }}>
      PROFILE
    </h4>

    <p style={{ marginBottom: "22px" }}>
      Hi, I'm <strong style={{ color: "#00e5ff" }}>Mithuna Malini</strong>, a
      final-year <strong>M.Sc. Data Science</strong> student at
      <strong> VIT Chennai</strong> with a <strong>CGPA of 9.25</strong> and
      <strong> 4th Rank</strong> in my department. I completed my Bachelor of
      Computer Applications at <strong>Stella Maris College</strong> with a
      CGPA of <strong>8.6</strong>.
    </p>

    {/* Interests */}
    <h4 style={{ color: "#00e5ff", marginBottom: "10px" }}>
      AREAS OF INTEREST
    </h4>

    <p style={{ marginBottom: "22px" }}>
      Artificial Intelligence, Machine Learning, Data Science, Big Data
      Analytics, Full-Stack Development, Backend Engineering, and Intelligent
      Software Systems. I enjoy solving real-world problems through innovative
      and scalable technology.
    </p>

    {/* Skills */}
    <h4 style={{ color: "#00e5ff", marginBottom: "10px" }}>
      TECHNICAL SKILLS
    </h4>

    <p style={{ marginBottom: "22px", lineHeight: "2" }}>
  <strong>Programming Languages:</strong> Python, Java, C, JavaScript, SQL, R
  <br />

  <strong>Data Science & Machine Learning:</strong> Pandas, NumPy, Scikit-learn, spaCy, BERT
  <br />

  <strong>Big Data Technologies:</strong> Hadoop, HDFS, Apache Spark, Hive, MapReduce
  <br />

  <strong>Web Development:</strong> React.js, Node.js, Express.js, FastAPI, HTML, CSS, MERN Stack
  <br />

  <strong>Databases:</strong> MongoDB, PostgreSQL
  <br />

  <strong>Tools & Platforms:</strong> Git, GitHub, Docker, Postman, VS Code
  <br />

  <strong>APIs & Technologies:</strong> REST APIs, JSON, JWT Authentication
</p>

    {/* Projects */}
    <h4 style={{ color: "#00e5ff", marginBottom: "10px" }}>
      PROJECTS
    </h4>

    <p style={{ marginBottom: "22px" }}>
      • Crime Hotspot Analysis & Visitor Safety Alert System (Hadoop & Spark)
      <br />
      • Algorithmic Fairness Analysis in Judicial AI (NLP & Machine Learning)
      <br />
      • AI-Based Pincode Service Finder
      <br />
      • Multiple Full-Stack Web & Mobile Applications using MERN Stack and Java
    </p>

    {/* Leadership */}
    <h4 style={{ color: "#00e5ff", marginBottom: "10px" }}>
      LEADERSHIP & EXPERIENCE
    </h4>

    <p style={{ marginBottom: "22px" }}>
      Event Coordinator for <strong>TESSERACT'26</strong>, managing technical
      events with 50+ participants. Attended the
      <strong> Statistical Inference Workshop</strong> conducted by the
      <strong> Indian Statistical Institute (ISI), Chennai</strong>, enhancing
      my analytical and statistical expertise.
    </p>

    {/* Goal */}
    <h4 style={{ color: "#00e5ff", marginBottom: "10px" }}>
      CAREER GOAL
    </h4>

    <p>
      I aspire to contribute as a <strong>Data Scientist</strong>,
      <strong> Machine Learning Engineer</strong>,
      <strong> AI Engineer</strong>, or
      <strong> Full-Stack Developer</strong>, leveraging data, AI, and software
      engineering to build intelligent solutions with real-world impact.
    </p>
  </div>
);


  return (
    <div style={styles.container}>
      <div style={styles.left}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', textAlign: 'left' }}>
         <h1 style={{ ...styles.h1, color: '#fff' }}>
  Hi, It's <span style={{ color: '#64ffda' }}>Mithuna</span>
</h1>
<h2 style={{ ...styles.h2, color: '#fff' }}>
  I'm a{' '}
  <span style={{ color: '#64ffda' }}>
    <Typewriter
      words={[
        'Data Scientist',
        'AI Enthusiast',
        'Machine Learning Developer',
        'Full Stack Developer',
        'Data Analyst'
      ]}
      loop={0}
      cursor
      cursorStyle="|"
      typeSpeed={70}
      deleteSpeed={50}
      delaySpeed={1000}
    />
  </span>
</h2>

<p style={styles.description}>
  <span
    style={{
      fontWeight: 'bold',
      color: '#00fff7',
      fontFamily: '"Poppins", sans-serif',
      fontSize: '1.2rem',
    }}
  >
    Building intelligent solutions through data, AI, and modern software.
  </span>
  <br />
  Final-year M.Sc. Data Science student at VIT Chennai with a passion for Artificial Intelligence,
  Machine Learning, Big Data Analytics, and Full-Stack Development. I enjoy transforming complex
  data into practical, scalable, and impactful solutions through technology.
</p>

          <div style={styles.socialIcons}>
            <a
              href="https://www.linkedin.com/in/mithuna-malini-vairavasamy-b75345362/"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.iconLink}
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/Mithuna-vairavasamy"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.iconLink}
            >
              <FaGithub />
            </a>
           <a
  href="mailto:mithunamalini1409@gmail.com"
  style={styles.iconLink}
  aria-label="Send email"
>
  <FaEnvelope />
</a>
          </div>
        </div>
        <div style={styles.buttonGroup}>
          <button style={styles.button} onClick={() => setShowAbout(true)}>
            About
          </button>
         <Link to="/education">
  <button style={styles.button}>Education</button>
</Link>
 <Link to="/Project">
  <button style={styles.button}>Project</button>
</Link>
<Link to="/ShowCase">
  <button style={styles.button}>Showcase</button>
</Link>
        </div>
      </div>

      <div style={styles.right}>
        <div style={styles.profileGlow}>
          <img src={profile } alt='profile' style={styles.profileImg} />
        </div>
      </div>

      {/* Modal for About */}
      <Modal show={showAbout} onClose={() => setShowAbout(false)}>
        <AboutContent />
      </Modal>
    </div>
  );
};

export default ProfileCard;
