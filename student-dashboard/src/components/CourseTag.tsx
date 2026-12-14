export interface CourseTagProps {
    courseName: string;
    color?: string;
}
export default function CourseTag({ courseName, color = "#2563eb" }: CourseTagProps) {
    return (
        <span className = "course-tag" style={{ backgroundColor: color }}>
            {courseName}
        </span>
    );
}