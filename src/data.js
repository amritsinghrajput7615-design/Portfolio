import ScreenShot1 from '../src/assets/Screenshot1.png';
import ScreenShot2 from '../src/assets/Screenshot2.png';
import ScreenShot3 from '../src/assets/Screenshot3.png';
export const SKILLS = [
  {
    icon: '🌐',
    title: 'Web Developer',
    desc: 'Building modern, responsive web applications using React.js, Node.js, and MongoDB. Focused on performance, clean UI, and scalable architecture.',
  },
  {
    icon: '⚙️',
    title: 'Full Stack Developer',
    desc: 'Developing end-to-end applications with REST APIs, authentication (JWT/Google OAuth), and real-time features using Socket.IO.',
  },
  {
    icon: '🚀',
    title: 'Problem Solver / Backend Enthusiast',
    desc: 'Passionate about solving real-world problems through code, working with APIs, databases, and system logic.',
  },
]

export const EXPERIENCE = [  {
    role: 'Self Experience',
    
    period: 'Jan 2026 – Feb 2026',
    side: 'right',
    points: [
      'Practicing Data Structures & Algorithms',
      'Building real-world web applications',
      'Learning deployment, APIs, and system design basics',
    ],
  },
  {
    role: 'MERN Stack Interview Platform',
   
    period: 'March 2026 – April 2026',
    side: 'left',
    points: [
      'Built a full-stack web app using MongoDB, Express, React, Node.js',
      'Implemented authentication (JWT + Google OAuth)',
      'Generated AI-based interview reports using API integration',
      'Deployed frontend on Vercel and backend on Render',
    ],
  },

  {
    role: 'Chat Application (Real-Time Messaging Platform)',
   
    period: 'Feb 2026 – Mar 2026',
    side: 'right',
    points: [
     ' Built a real-time chat application using React.js, Node.js, Express, and MongoDB',
'Implemented real-time messaging using WebSockets / Socket.IO',
'Designed secure user authentication (JWT / Google OAuth if used)',
'Created features like one-to-one chat, message timestamps, and user status (online/offline)',
'Developed responsive UI with modern design using Tailwind CSS',
'Handled backend APIs and database schema for efficient message storage',
'Deployed application using Vercel (frontend) and Render (backend)'
    ],
  },
]

export const TECH = [
  { label: 'HTML5',      color: '#e34f26', bg: '#2a1208' },
  { label: 'CSS3',       color: '#2965f1', bg: '#080f2a' },
  { label: 'JavaScript', color: '#f7df1e', bg: '#2a2500' },
  { label: 'Tailwind CSS', color: '#38b2ac', bg: '#081c1a' },
  { label: 'React',      color: '#61dafb', bg: '#082028' },

  { label: 'Node.js',    color: '#6cc24a', bg: '#0c1f0a' },
  { label: 'Three.js',   color: '#ffffff', bg: '#1a1a1a' },
  { label: 'MongoDB',    color: '#47a248', bg: '#0a1f0a' },
  
]

export const PROJECTS = [
  {
    title: 'Interview platform',
    desc: 'Built a full-stack AI-powered interview platform with authentication, real-time interview generation, and automated feedback reports. Integrated PDF parsing and backend AI services to evaluate user responses.',
    tags: ["#react",
  "#nodejs",
  "#express",
  "#mongodb",
  "#jwt",
  "#googleauth",
  "#ai",
  "#pdfparsing",
  "#fullstack"],
    img: ScreenShot1,
    imgAlt: '3D space galaxy visual',
    url: 'https://interview-platform5.vercel.app/',
  },
  {
    title: 'Real-Time Chat Application',
    desc: 'Built a full-stack real-time chat application enabling users to send and receive instant messages using WebSockets. Implemented secure user authentication, live message updates, and scalable backend APIs. Designed a responsive UI for seamless communication across devices.',
    tags: [
  "#react",
  "#nodejs",
  "#socketio",
  "#realtime",
  "#chatapp",
  "#mongodb"
],
    img: ScreenShot2,
    imgAlt: 'Crypto trading charts',
    url: 'https://e-chatting-platform-frontend4.vercel.app/',
  },
  {
    title: 'Personal Expense Tracker',
    desc: 'Built a full-stack expense tracking application to manage daily income and expenses with real-time updates. Implemented secure user authentication, categorized transactions, and interactive dashboards for better financial insights.',
    tags: [
  "#react",
  "#nodejs",
  "#mongodb",
  "#fullstack",
  "#finance",
  "#dashboard"
],
    img: ScreenShot3,
    imgAlt: 'AI chat interface',
    url: 'https://money-tracker-frontend-w9s6.onrender.com',
  },
]

export const TESTIMONIALS = [
  {
    quote: "I thought it was impossible to make a website as beautiful as our product, but Amrit Kumar proved me wrong.",
    name: 'Sara Lee',
    role: 'CEO at Acme Co',
    avatar: 'SL',
  },
  {
    quote: "I've never met a web developer who truly cares about their clients' success like Amrit Kumar does.",
    name: 'Chris Brown',
    role: 'CEO at BJ Corp',
    avatar: 'CB',
  },
  {
    quote: 'Amrit Kumar delivered beyond expectations. The 3D elements he built made our site truly unforgettable.',
    name: 'Lisa Wang',
    role: 'CTO at IBM Integrated',
    avatar: 'LW',
  },
]
