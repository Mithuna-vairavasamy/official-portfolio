import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Education.css';
import { FaAward, FaLaptopCode, FaBriefcase } from 'react-icons/fa';

// Import images from src/Assest
import SchoolLogo from '../Assest/school.png';
import CollegeLogo from '../Assest/college.png';
import VitLogo from '../Assest/vit.png';
import InternshipLogo from '../Assest/ozzi.png';
import presentation from '../Assest/present.png';
import rank from '../Assest/rank.jpg';
import coordinator from '../Assest/coordinator.jpg';
import isi from '../Assest/isi.jpg';
import mongodb from '../Assest/mongodb.png';

// Certificates
import internshipCert from '../Assest/intership-cert.jpeg';
import workshopCert from '../Assest/workshop-cert.jpg';
import presentationCert from '../Assest/presentation-cert.png';
import gp from '../Assest/gp.jpg'
import pythonCert from '../Assest/course.png'
import centum from '../Assest/centum.jpg';

const Education = () => {
  const navigate = useNavigate();

  // State for modal
  const [showModal, setShowModal] = useState(false);
  const [modalImage, setModalImage] = useState(null);

  // Function to open modal
  const openModal = (img) => {
    setModalImage(img);
    setShowModal(true);
  };

  // Grouped Education Data
  const sections = [
   {
  category: 'EDUCATION',
  items: [
    {
      year: '2025 - 2027',
      title: 'Master of Science in Data Science',
      institution: 'Vellore Institute of Technology (VIT), Chennai',
      percentage: 'CGPA 9.25',
      description:
        'Final-year M.Sc. Data Science student with a current CGPA of 9.25. Building expertise in machine learning, deep learning, artificial intelligence, data analytics, big data technologies, and statistical modeling through academic coursework and practical projects.',
      icon: <img src={VitLogo} alt="VIT Logo" className="edu-img" />,
    },
    {
      year: '2022 - 2025',
      title: 'Bachelor of Computer Applications (BCA)',
      institution: 'Stella Maris College',
      percentage: 'CGPA 8.6',
      description:
        'Completed a Bachelor of Computer Applications with a CGPA of 8.6. Developed a strong foundation in programming, database management systems, web development, software engineering, and problem-solving through academic projects and practical learning.',
      icon: <img src={CollegeLogo} alt="College Logo" className="edu-img" />,
    },
    {
      year: '2021',
      title: 'Higher Secondary Education',
      institution: 'Sri Sankara Vidyalaya School',
      percentage: 'Percentage 96%',
      description:
        'Completed higher secondary education in Commerce with Business Mathematics, achieving 96%. Built a strong foundation in mathematics, accounting, business studies, analytical thinking, and quantitative reasoning.',
      icon: <img src={SchoolLogo} alt="School Logo" className="edu-img" />,
    },
  ],
},
   {
  category: 'AWARDS',
  items: [
    {
      year: '2026',
      title: '4th Rank Holder – M.Sc. Data Science',
      institution: 'Vellore Institute of Technology (VIT), Chennai',
      description:
        'Recognized as the 4th Rank Holder in the M.Sc. Data Science program for outstanding academic performance, demonstrating consistency, dedication, and excellence throughout the curriculum.',
      icon: <FaAward className="edu-icon" />,
      certificate: rank,
    },
    {
      year: '2025',
      title: 'General Proficiency Award',
      institution: 'Stella Maris College',
      description:
        'Honored with the General Proficiency Award for maintaining consistent academic excellence throughout all semesters. The award was presented by IAS Officer Innocent Divya.',
      icon: <FaAward className="edu-icon" />,
      certificate: gp,
    },
    {
      year: '2021',
      title: 'Centum Award',
      institution: 'Sri Sankara Vidyalaya School',
      description:
        'Recognized for securing Centum (100/100) in Commerce and Accountancy, reflecting exceptional academic excellence and strong analytical ability.',
      icon: <FaAward className="edu-icon" />,
      certificate: centum,
    },
  ],
},
  {
  category: 'EXPERIENCE',
  items: [
    {
      year: '2026',
      title: 'Event Coordinator – TESSERACT’26',
      institution: 'Vellore Institute of Technology (VIT), Chennai',
      description:
        'Served as an Event Coordinator for TESSERACT’26, organizing the Data Treasure Hunt with over 50 participants. Collaborated with fellow coordinator Yugadarrshini S and a dedicated team to plan, execute, and manage the event while handling real-time challenges. This experience strengthened my leadership, teamwork, communication, and event management skills.',
      icon: <FaBriefcase className="edu-icon" />,
      certificate: coordinator,
    },
    {
      year: '2026',
      title: 'Workshop on Statistical Inference',
      institution: 'Indian Statistical Institute (ISI), Chennai',
      description:
        'Attended a specialized workshop on Statistical Inference covering Hypothesis Testing, Independent & Paired t-Tests, ANOVA, and Nonparametric Statistical Methods. The workshop emphasized selecting appropriate statistical techniques based on data characteristics, reinforcing strong analytical and data-driven decision-making skills.',
      icon: <FaLaptopCode className="edu-icon" />,
      certificate: isi,
    },
    {
      year: '2026',
      title: 'MongoDB Certification',
      institution: 'Simplilearn SkillUp',
      description:
        'Successfully completed the Introduction to MongoDB certification through Simplilearn SkillUp. Gained practical knowledge of MongoDB fundamentals, CRUD operations, collections, indexing, and real-world NoSQL database applications.',
      icon: <FaLaptopCode className="edu-icon" />,
      certificate: mongodb,
    },
    {
      year: '2024',
      title: 'Course Completion',
      institution: 'Udemy',
      description:
        'Successfully completed the "100 Days of Python" course on Udemy, covering Python fundamentals, object-oriented programming, automation, data handling, APIs, GUI development, and hands-on projects including game development.',
      icon: <FaLaptopCode className="edu-icon" />,
      certificate: pythonCert,
    },
    {
      year: '2025',
      title: 'International Conference Presentation',
      institution: 'Kristu Jayanti College, Bangalore',
      description:
        'Presented the research paper "DaLert: Pioneering the Future of DevOps with Chatbots and Intelligence Monitoring for Disaster Prediction and Assistance" at the International Conference on Computational Intelligence held on February 27–28, 2025.',
      icon: <img src={presentation} alt="Presentation Logo" className="edu-img" />,
      certificate: presentationCert,
    },
    {
      year: '2024',
      title: 'Workshop',
      institution: 'Kloop Company',
      description:
        'Completed a one-month MERN Stack workshop under industry experts, gaining practical experience in full-stack web development and modern JavaScript technologies.',
      icon: <FaLaptopCode className="edu-icon" />,
      certificate: workshopCert,
    },
    {
      year: '2023',
      title: 'React.js Internship',
      institution: 'Ozzitech Company',
      description:
        'Worked as a Front-End Development Intern using React.js, building responsive user interfaces while applying concepts such as reusable components, state management, routing, and modern web development practices.',
      icon: <img src={InternshipLogo} alt="Internship Logo" className="edu-img" />,
      certificate: internshipCert,
    },
  ],
},
  ];

  return (
    <section className="education-section" id="education">
      {/* Back button */}
      <button
        className="back-button"
        onClick={() => navigate('/')}
        aria-label="Go back to home"
      >
        ← Back
      </button>

 

      <h2 className="education-title">My Journey</h2>

      {/* Loop through sections */}
      {sections.map((section, index) => (
        <div key={index} className="edu-section">
          <h3 className="section-heading">{section.category}</h3>
          <div className="edu-container">
            {section.items.map((item, i) => (
              <div key={i} className="edu-card">
                <div className="edu-left">
                  {item.icon}
                  <div>
                    <h3>{item.title}</h3>
                    <p className="institution">{item.institution}</p>
                    <p className="year">{item.year}</p>
                  </div>
                </div>
                <div className="edu-right">
                  {item.percentage && (
                    <p className="percentage">{item.percentage}</p>
                  )}
                  <p>{item.description}</p>
                  {item.certificate && (
                    <button
                      className="cert-btn"
                      onClick={() => openModal(item.certificate)}
                    >
                      View Certificate
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img src={modalImage} alt="Certificate" className="modal-img" />
            <button className="close-btn" onClick={() => setShowModal(false)}>
              ✖
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Education;
