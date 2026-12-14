import DashboardHeader from "./components/DashboardHeader";
import StatBadge from "./components/StatBadge";
import StudentCard from "./components/StudentCard";

const INITIAL_STUDENTS = [
  {
    id: "23-51221-1",
    name: "Faruk Ahmed Sifat",
    avatar: "https://api.dicebear.com/9.x/initials/svg?seed=Faruk%20Ahmed",
    gpa: 3.78,
    major: "Software Engineering",
    courses: [
      { name: "Web Tech", color: "#0284c7" },
      { name: "Operating Systems", color: "#7c3aed" },
      { name: "Computer Graphics", color: "#0d9488" },
    ],
  },
  {
    id: "23-51259-1",
    name: "Mosharof Hossain",
    avatar: "https://api.dicebear.com/9.x/initials/svg?seed=Mosharof%20Hossain",
    gpa: 3.65,
    major: "Computer Science",
    courses: [
      { name: "Data Comm", color: "#2563eb" },
      { name: "Computer Organization & Architecture", color: "#118b56" },
      { name: "Computer Network", color: "#1f4cad" },
      { name: "Computer Vision & Pattern recognition", color: "#9027db" },
      { name: "Advanced Webtech", color: "#1b0754" },
      { name: "Natural Language Processing", color: "#244c3e" },
    ],
  },
  {
    id: "23-51304-1",
    name: "Nusrat Jahan",
    avatar: "https://api.dicebear.com/9.x/initials/svg?seed=Nusrat%20Jahan",
    gpa: 3.91,
    major: "Data Science",
    courses: [
      { name: "Machine Learning", color: "#059669" },
      { name: "Statistics", color: "#d97706" },
    ],
  },
  {
    id: "23-51257-1",
    name: "Tanvir Al Nagin",
    avatar: "https://api.dicebear.com/9.x/initials/svg?seed=Tanvir%20Rahman",
    gpa: 3.82,
    major: "Information Systems",
    courses: [
      { name: "Database Systems", color: "#4f46e5" },
      { name: "Software QA", color: "#be123c" },
    ],
  },
  {
    id: "23-51318-1",
    name: "Sadia Afrin",
    avatar: "https://api.dicebear.com/9.x/initials/svg?seed=Sadia%20Afrin",
    gpa: 3.88,
    major: "Computer Science",
    courses: [
      { name: "Artificial Intelligence", color: "#7c3aed" },
      { name: "Algorithms", color: "#0284c7" },
      { name: "Discrete Mathematics", color: "#059669" },
    ],
  },
  {
    id: "23-51342-1",
    name: "Mahmudul Hasan",
    avatar: "https://api.dicebear.com/9.x/initials/svg?seed=Mahmudul%20Hasan",
    gpa: 3.54,
    major: "Software Engineering",
    courses: [
      { name: "Object Oriented Programming 2", color: "#2563eb" },
      { name: "Software Requirement Engineering", color: "#d97706" },
      { name: "Database Systems", color: "#4f46e5" },
    ],
  },
  {
    id: "23-51367-1",
    name: "Tasnim Tabassum",
    avatar: "https://api.dicebear.com/9.x/initials/svg?seed=Tasnim%20Tabassum",
    gpa: 3.95,
    major: "Data Science",
    courses: [
      { name: "Deep Learning", color: "#9027db" },
      { name: "Data Mining", color: "#0d9488" },
      { name: "Big Data Analytics", color: "#be123c" },
      { name: "Linear Algebra", color: "#1f4cad" },
    ],
  },
  {
    id: "23-51389-1",
    name: "Rafiul Islam",
    avatar: "https://api.dicebear.com/9.x/initials/svg?seed=Rafiul%20Islam",
    gpa: 3.42,
    major: "Computer Network & Security",
    courses: [
      { name: "Cyber Security", color: "#dc2626" },
      { name: "Computer Network", color: "#1f4cad" },
      { name: "Cryptography", color: "#1b0754" },
    ],
  },
  {
    id: "23-51405-1",
    name: "Jannatul Ferdous",
    avatar: "https://api.dicebear.com/9.x/initials/svg?seed=Jannatul%20Ferdous",
    gpa: 3.76,
    major: "Information Systems",
    courses: [
      { name: "Enterprise Resource Planning", color: "#118b56" },
      { name: "System Analysis & Design", color: "#0284c7" },
    ],
  },
  {
    id: "23-51422-1",
    name: "Shakib Al Mamun",
    avatar: "https://api.dicebear.com/9.x/initials/svg?seed=Shakib%20Al%20Mamun",
    gpa: 3.69,
    major: "Computer Science",
    courses: [
      { name: "Compiler Design", color: "#b45309" },
      { name: "Operating Systems", color: "#7c3aed" },
      { name: "Theory of Computation", color: "#244c3e" },
    ],
  },
  {
    id: "23-51449-1",
    name: "Nadia Sultana",
    avatar: "https://api.dicebear.com/9.x/initials/svg?seed=Nadia%20Sultana",
    gpa: 3.84,
    major: "Software Engineering",
    courses: [
      { name: "Software Project Management", color: "#059669" },
      { name: "Human Computer Interaction", color: "#db2777" },
      { name: "Web Tech", color: "#0284c7" },
    ],
  },
  {
    id: "23-51471-1",
    name: "Tariqul Islam",
    avatar: "https://api.dicebear.com/9.x/initials/svg?seed=Tariqul%20Islam",
    gpa: 3.31,
    major: "Computer Engineering",
    courses: [
      { name: "Microprocessor & Embedded Systems", color: "#4f46e5" },
      { name: "Digital Logic Design", color: "#0d9488" },
      { name: "VLSI Design", color: "#9333ea" },
    ],
  },
  {
    id: "23-51493-1",
    name: "Fariha Rahman",
    avatar: "https://api.dicebear.com/9.x/initials/svg?seed=Fariha%20Rahman",
    gpa: 3.92,
    major: "Data Science",
    courses: [
      { name: "Natural Language Processing", color: "#244c3e" },
      { name: "Machine Learning", color: "#059669" },
      { name: "Data Visualization", color: "#ea580c" },
    ],
  },
  {
    id: "23-51510-1",
    name: "Mehedi Hasan",
    avatar: "https://api.dicebear.com/9.x/initials/svg?seed=Mehedi%20Hasan",
    gpa: 3.61,
    major: "Information Systems",
    courses: [
      { name: "Cloud Computing", color: "#0284c7" },
      { name: "Business Intelligence", color: "#be123c" },
      { name: "Software QA", color: "#7c3aed" },
    ],
  },
];

const NAV_ITEMS = [
  { label: "Overview", href: "#overview" },
  { label: "Students", href: "#students" },
  { label: "Courses", href: "#courses" },
];

function App() {
  const totalStudents = INITIAL_STUDENTS.length;
  const averageGpa = (
    INITIAL_STUDENTS.reduce((sum, s) => sum + s.gpa, 0) / totalStudents
  ).toFixed(2);

  return (
    <div className="dashboard-container" id="overview">
      <DashboardHeader
        title="Student Dashboard"
        tagline="Academic overview, enrolled courses, and performance summary"
        navItems={NAV_ITEMS}
      />

      <section className="summary-bar" aria-label="Dashboard Summary">
        <StatBadge statName="Total Students" statValue={totalStudents} />
        <StatBadge statName="Average GPA" statValue={averageGpa} />
      </section>

      <main className="student-grid">
        {INITIAL_STUDENTS.map((student) => (
          <StudentCard
            key={student.id}
            name={student.name}
            id={student.id}
            avatar={student.avatar}
            gpa={student.gpa}
            major={student.major}
            courses={student.courses}
          />
        ))}
      </main>
    </div>
  );
}

export default App;