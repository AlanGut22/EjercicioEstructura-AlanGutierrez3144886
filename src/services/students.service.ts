import { Student } from "../models/student.model";

export class StudentService {

    private students: Student[] = [
        {
            id: 1,
            firstName: "Ana",
            lastName: "Gómez",
            email: "ana.gomez@example.com"
        },
        {
            id: 2,
            firstName: "Luis",
            lastName: "Martínez",
            email: "luis.martinez@example.com"
        },
        {
            id: 3,
            firstName: "Camila",
            lastName: "Rodríguez",
            email: "camila.rodriguez@example.com"
        },
        {
            id: 4,
            firstName: "Santiago",
            lastName: "Hernández",
            email: "santiago.hernandez@example.com"
        },
        {
            id: 5,
            firstName: "Valeria",
            lastName: "Castillo",
            email: "valeria.castillo@example.com"
        }
    ];

    getStudents() {
        return this.students
    }

    getStudentById(id: number) {
        return this.students.find(student => student.id === id)
    }

    createStudent(body: Student) {
        body.id = this.students.length + 1
        return this.students.push(body)
    }

    updateStudent(id: number, body: Partial<Student>) {
        return this.students = this.students.map(student => student.id === id ? { ...student, ...body } : student)
    }

    deleteStudent(id: number) {
        return this.students = this.students.filter(student => student.id !== id);
    }
}