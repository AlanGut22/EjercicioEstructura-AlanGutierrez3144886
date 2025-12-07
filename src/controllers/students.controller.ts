import { Request, Response } from "express"
import { StudentService } from "../services/students.service"
import { Student } from "../models/student.model"

const service = new StudentService()

export function getAllStudents(req: Request, res: Response) {
    const students = service.getStudents()
    res.status(200).json(students)
}

export function getStudentById(req: Request, res: Response) {
    const id = parseInt(req.params.id)
    const student = service.getStudentById(id)
    if (student) {
        res.status(200).json(student)
    } else {
        res.status(404).json({ message: "Estudiante no encontrado" })
    }
}

export function createStudent(req: Request, res: Response) {
    const body: Student = req.body;
    const student = service.createStudent(body)
    if (student) {
        res.status(201).json({ body })
    } else {
        res.status(400).json({ message: "Estudiante no encontrado" })
    }
}

export function updateStudent(req: Request, res: Response) {
    const id = parseInt(req.params.id);
    const body: Partial<Student> = req.body;
    const student = service.updateStudent(id, body)
    if (student) {
        res.status(204).send()
    } else {
        res.status(400).json({ message: "Estudiante no actualizado" })
    }
}

export function deleteStudent(req: Request, res: Response) {
    const id = parseInt(req.params.id)
    const student = service.deleteStudent(id)
    if (student) {
        res.status(204).send()
    } else {
        res.status(400).json({ message: "Estudiante no eliminado" })
    }
}