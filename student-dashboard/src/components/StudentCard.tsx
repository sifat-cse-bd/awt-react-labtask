import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";

interface StudentCourse {
    name: string;
    color: string;
}
interface StudentCardProps {
    name: string;
    id: string | number;
    avatar: string;
    gpa: number;
    major: string;
    courses?: StudentCourse[];
}

export default function StudentCard({ name, id, avatar, gpa, major, courses }: StudentCardProps) {
    return (
        <div className="student-card">
            <div className="student-top">
                <img src={avatar} alt={`${name}'s avatar`} className="student-avatar" />

                <div className="student-info">
                    <h2 className="student-name">{name}</h2>
                    <p className="student-meta">ID: {id}</p>
                    <p className="student-meta">Major: {major}</p>
                </div>

                <StatBadge statName="GPA" statValue={gpa} />
            </div>



            <div className="student-courses">
                {courses?.map((course) => (
                    <CourseTag
                        key={course.name}
                        courseName={course.name}
                        color={course.color}
                    />
                ))}
            </div>
        </div>
    );
}
