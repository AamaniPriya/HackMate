const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');

// 10 sample students (2 ABES, 2 GL Bajaj, and 6 from other Delhi/NCR colleges)
const sampleStudents = [
  {
    name: 'Ritika Agarwal',
    email: 'ritika.agarwal@abes.example.com',
    college: 'ABES Engineering College (Ghaziabad)',
    course: 'B.Tech CSE',
    year: '3rd Year',
    role: 'Developer',
    skills: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'HTML'],
    bio: 'Full-stack learner who enjoys building clean web apps for weekend hackathons.',
    github: 'https://github.com/ritika-demo',
    linkedin: 'https://linkedin.com/in/ritika-demo',
    lookingForTeam: true,
  },
  {
    name: 'Harsh Vardhan',
    email: 'harsh.vardhan@abes.example.com',
    college: 'ABES Engineering College (Ghaziabad)',
    course: 'B.Tech IT',
    year: '2nd Year',
    role: 'AI/ML',
    skills: ['Python', 'Machine Learning', 'Pandas', 'Scikit-learn', 'Flask'],
    bio: 'Interested in practical ML projects and data-driven hackathon prototypes.',
    github: 'https://github.com/harsh-demo',
    linkedin: 'https://linkedin.com/in/harsh-demo',
    lookingForTeam: true,
  },
  {
    name: 'Sneha Tiwari',
    email: 'sneha.tiwari@glbajaj.example.com',
    college: 'GL Bajaj Institute of Technology and Management (Greater Noida)',
    course: 'B.Tech CSE',
    year: '3rd Year',
    role: 'Designer',
    skills: ['Figma', 'UI/UX', 'Wireframing', 'CSS', 'Canva'],
    bio: 'UI/UX enthusiast who turns rough hackathon ideas into intuitive prototypes.',
    github: 'https://github.com/sneha-demo',
    linkedin: 'https://linkedin.com/in/sneha-demo',
    lookingForTeam: true,
  },
  {
    name: 'Devansh Mishra',
    email: 'devansh.mishra@glbajaj.example.com',
    college: 'GL Bajaj Institute of Technology and Management (Greater Noida)',
    course: 'B.Tech CSAI',
    year: '2nd Year',
    role: 'Presenter',
    skills: ['Pitching', 'Product Strategy', 'Storytelling', 'Canva', 'Python'],
    bio: 'Focused on problem framing, user research, pitch decks, and live demos.',
    github: '',
    linkedin: 'https://linkedin.com/in/devansh-demo',
    lookingForTeam: true,
  },
  {
    name: 'Aarav Sharma',
    email: 'aarav.sharma@dtu.example.com',
    college: 'DTU',
    course: 'B.Tech CSE',
    year: '3rd Year',
    role: 'Developer',
    skills: ['JavaScript', 'React', 'Node.js', 'Express', 'MongoDB'],
    bio: 'Backend and frontend builder passionate about shipping working MVPs quickly.',
    github: 'https://github.com/aarav-demo',
    linkedin: 'https://linkedin.com/in/aarav-demo',
    lookingForTeam: true,
  },
  {
    name: 'Ananya Verma',
    email: 'ananya.verma@igdtuw.example.com',
    college: 'IGDTUW',
    course: 'B.Tech IT',
    year: '2nd Year',
    role: 'Designer',
    skills: ['Figma', 'UI/UX', 'Prototyping', 'Accessibility', 'CSS'],
    bio: 'Product designer focused on clear user flows and accessible web interfaces.',
    github: 'https://github.com/ananya-demo',
    linkedin: 'https://linkedin.com/in/ananya-demo',
    lookingForTeam: true,
  },
  {
    name: 'Rohan Mehta',
    email: 'rohan.mehta@iiitd.example.com',
    college: 'IIIT Delhi',
    course: 'B.Tech CSAI',
    year: '4th Year',
    role: 'AI/ML',
    skills: ['Python', 'PyTorch', 'NLP', 'FastAPI', 'Docker'],
    bio: 'Building applied NLP and computer vision demos for student hackathons.',
    github: 'https://github.com/rohan-demo',
    linkedin: 'https://linkedin.com/in/rohan-demo',
    lookingForTeam: true,
  },
  {
    name: 'Meera Nair',
    email: 'meera.nair@srcc.example.com',
    college: 'SRCC',
    course: 'B.A. Economics (Hons)',
    year: '3rd Year',
    role: 'Presenter',
    skills: ['Pitching', 'Market Research', 'Storytelling', 'SQL', 'Excel'],
    bio: 'Handles business models, competitive analysis, pitch decks, and judge Q&A.',
    github: '',
    linkedin: 'https://linkedin.com/in/meera-demo',
    lookingForTeam: true,
  },
  {
    name: 'Kabir Malhotra',
    email: 'kabir.malhotra@iitd.example.com',
    college: 'IIT Delhi',
    course: 'B.Tech EE',
    year: '3rd Year',
    role: 'AI/ML',
    skills: ['Python', 'TensorFlow', 'OpenCV', 'React', 'Git'],
    bio: 'Interested in edge AI, healthcare tools, and collaborative rapid prototyping.',
    github: 'https://github.com/kabir-demo',
    linkedin: 'https://linkedin.com/in/kabir-demo',
    lookingForTeam: true,
  },
  {
    name: 'Ishita Gupta',
    email: 'ishita.gupta@nsut.example.com',
    college: 'NSUT',
    course: 'B.Tech ECE',
    year: '2nd Year',
    role: 'Developer',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'REST API'],
    bio: 'Frontend developer exploring full-stack JavaScript and eager to join a team.',
    github: 'https://github.com/ishita-demo',
    linkedin: 'https://linkedin.com/in/ishita-demo',
    lookingForTeam: false,
  },
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const hashedPassword = await bcrypt.hash('password123', 10);

    let inserted = 0;
    let skipped = 0;

    for (const student of sampleStudents) {
      const exists = await User.findOne({ email: student.email });
      if (exists) {
        skipped++;
        continue;
      }

      await User.create({
        ...student,
        password: hashedPassword,
      });
      inserted++;
    }

    console.log(`Seed complete: ${inserted} inserted, ${skipped} already existed.`);
    console.log('Demo login password for all seeded accounts: password123');
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();
