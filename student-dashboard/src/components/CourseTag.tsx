export interface CourseTagProps {
    name: string;
    color?: string;
}
export default function CourseTag({ name, color = "#2563eb" }: CourseTagProps) {
    return (
        <span className = "course-tag" style={{ backgroundColor: color }}>
            {name}
        </span>
    );
}