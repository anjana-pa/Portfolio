// import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      {/* Navbar */}
      <nav className="navbar">
        <h1 className="logo">My Portfolio</h1>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#resume">Resume</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Home */}
      <section id="home" className="home">
        <h2>ANJANA P A</h2>
        <p className="tagline">Full-Stack Developer | MERN & .NET</p>
        <p>I build modern, scalable web applications.</p>
      </section>

      {/* About */}
      <section id="about" className="about">
        <h2>About Me</h2>
        <img src="/me.jpg" alt="Your Name" className="profile-pic" />
        <p>
          Results driven Software Developer with hands-on experience in designing and developing dynamic web and desktop applications using
React.js, Node.js, Redux, and Serverless architectures on AWS. I am skilled in building responsive user interfaces, implementing REST
APIs, and managing databases including MySQL and MongoDB. Strong foundation in JavaScript
(ES6+), TypeScript, Python, Java, and C#, with additional expertise in Flutter, ASP.NET, and Agile methodologies.
        </p>
        <p><strong>Education:</strong></p>
        <p><strong>Masters:</strong> Master of Computer Applications (MCA) | KMCT Engineering College, Calicut | 2022 – 2024</p>
        <p><strong>Bachelors:</strong> Bachelor of Computer Applications (BCA) | University of Calicut | 2018 – 2021</p>
      </section>
      {/* Experience */}
<section id="experience" className="experience">
  <h2>Experience</h2>
  <div className="experience-item">
    <h3>Software Developer</h3>
    <span className="company">Selacto Solutions Pvt Ltd | Jul 2024 – Present</span>
    <ul>
      <li>Contributed to the development of a real-time web application using React.js for dynamic frontend interfaces, Node.js and
ASP.NET for backend services.</li>
      <li>Built responsive user interfaces with React.js and Redux, improving performance and user experience.</li>
      <li>Implemented Serverless solutions using AWS Lambda and the Serverless Framework to enhance scalability and reduce
infrastructure costs.</li>
      <li>Technologies : JavaScript,React.js,Expressjs,Node.js,WPF,.Net,MVC,Wordpress,MySQL,MongoDB.</li>
    </ul>
  </div>
</section>


      {/* Projects */}
      <section id="projects" className="projects">
        <h2>Projects</h2>
        <div className="project-card">
          <h3>Global Entertainment Manufacturure Website</h3>
          <p>Built a dynamic, user-friendly website to showcase products, services, and brand story for a global entertainment
manufacturer using React.js. Implemented multilingual support, responsive layouts, and seamless navigation to improve accessibility and user
engagement.</p>
          {/* <a href="https://github.com/yourgithub/project1" target="_blank" rel="noreferrer">GitHub</a> |  */}
          <a href="https://gemplay.com.jo/" target="_blank" rel="noreferrer"> Live Demo</a>
        </div>
        <div className="project-card">
          <h3>KM foundations Website</h3>
          <p>Designed and developed a wordepress website for educational purposes.</p>
          <a href="https://kmfoundation.co.in/" target="_blank" rel="noreferrer">Live Demo</a>
        </div>
        <div className="project-card">
          <h3>Billing App</h3>
          <p>Designed and developed a desktop-based billing application to automate invoicing and payment processes using C#. Utilized MySQL for structured data storage and optimized retrieval, ensuring fast query performance. Improved efficiency by reducing manual billing tasks and streamlining payment tracking.</p>
          {/* <a href="https://github.com/yourgithub/project2" target="_blank" rel="noreferrer">GitHub</a> */}
        </div>
        <div className="project-card">
          <h3>Production Automation System</h3>
          <p>Industry-level application built using React and Node.js to streamline manufacturing workflows and operations.Integrated real-time task tracking, status monitoring, and data visualization to improve operational efficiency.</p>
          {/* <a href="https://github.com/yourgithub/project2" target="_blank" rel="noreferrer">GitHub</a> */}
        </div>
        <div className="project-card">
          <h3>Furniture Hub</h3>
          <p>This Furniture App we tries to implement a fully online shopping site based on Augmented Reality buit using Python.</p>
          <a href="https://github.com/anjana-pa/AR" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </section>

    {/* Skills */}
<section id="skills" className="skills">
  <h2>Skills</h2>

  <div className="skill-category">
    <h3>Programming Languages</h3>
    <ul>
      <li>JavaScript (ES6+)</li>
      <li>TypeScript</li>
      <li>Python</li>
      <li>Java</li>
      <li>C#</li>
      <li>Flutter</li>
    </ul>
  </div>

  <div className="skill-category">
    <h3>Web & Mobile Development</h3>
    <ul>
      <li>Node.js</li>
      <li>Express.js</li>
      <li>React.js</li>
      <li>Redux</li>
      <li>ASP.NET</li>
      <li>MVC</li>
      <li>WPF</li>
      <li>RESTful APIs</li>
      <li>JSX</li>
      <li>CSS3</li>
      <li>Tailwind CSS</li>
      <li>Wordpress</li>
    </ul>
  </div>

  <div className="skill-category">
    <h3>Databases</h3>
    <ul>
      <li>SQL</li>
      <li>MySQL</li>
      <li>MongoDB</li>
      <li>DBMS</li>
    </ul>
  </div>

  <div className="skill-category">
    <h3>Cloud & Serverless</h3>
    <ul>
      <li>AWS Lambda</li>
      <li>Serverless Framework</li>
    </ul>
  </div>

  <div className="skill-category">
    <h3>Tools & Version Control</h3>
    <ul>
      <li>Git</li>
      <li>Postman</li>
    </ul>
  </div>

  <div className="skill-category">
    <h3>Other</h3>
    <ul>
      <li>Object-Oriented Programming (OOP)</li>
      <li>Agile Development</li>
    </ul>
  </div>
</section>


      {/* Resume */}
      <section id="resume" className="resume">
        <h2>Resume</h2>
        <p>Download my resume below:</p>
        <a href="/resume.pdf" download className="btn">Download Resume</a>
      </section>

      {/* Contact */}
      <section id="contact" className="contact">
        <h2>Contact me</h2>
        <p>Email: <a href="mailto:anjanaanu0789l@gmail.com">anjanaanu0789@gmail.com</a></p>
        <p>LinkedIn: <a href="https://www.linkedin.com/in/anjana-pa" target="_blank" rel="noreferrer">https://www.linkedin.com/in/anjana-pa</a></p>
        <p>GitHub: <a href="https://github.com/anjana-pa" target="_blank" rel="noreferrer">https://github.com/anjana-pa</a></p>
        <p>Phone: +91 7306668013</p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 ANJANA | All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default App;
