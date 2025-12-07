import { Course } from "../models/course.model";

export class CourseService {

    private courses: Course[] = [
        {
            id: 1,
            code: "CS101",
            name: "Introducción a la Programación",
            capacity: 30
        },
        {
            id: 2,
            code: "DB202",
            name: "Bases de Datos I",
            capacity: 25
        },
        {
            id: 3,
            code: "WD303",
            name: "Desarrollo Web Frontend",
            capacity: 20
        }
    ]

    getCourses() {
        return this.courses
    }

    getCourseById(id: number) {
        return this.courses.find(course => course.id === id)
    }

    createCourse(body: Course) {
        body.id = this.courses.length + 1
        return this.courses.push(body)
    }

    updateCourse(id: number, body: Partial<Course>) {
        return this.courses = this.courses.map(course => course.id === id ? { ...course, ...body } : course)
    }

    deleteCourse(id: number) {
        return this.courses = this.courses.filter(course => course.id !== id);
    }
}