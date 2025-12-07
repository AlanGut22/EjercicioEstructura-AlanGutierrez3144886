import { Request, Response } from "express"
import { CourseService } from "../services/course.service"
import { Course } from "../models/course.model"

const service = new CourseService()

export function getAllCourses(req: Request, res: Response) {
    const courses = service.getCourses()
    res.status(200).json(courses)
}

export function getCourseById(req: Request, res: Response) {
    const id = parseInt(req.params.id)
    const course = service.getCourseById(id)
    if (course) {
        res.status(200).json(course)
    } else {
        res.status(404).json({ message: "Curso no encontrado" })
    }
}

export function createCourse(req: Request, res: Response) {
    const body: Course = req.body;
    const course = service.createCourse(body)
    if (course) {
        res.status(201).json({ body })
    } else {
        res.status(400).json({ message: "Curso no encontrado" })
    }
}

export function updateCourse(req: Request, res: Response) {
    const id = parseInt(req.params.id);
    const body: Partial<Course> = req.body;
    const course = service.updateCourse(id, body)
    if (course) {
        res.status(204).send()
    } else {
        res.status(400).json({ message: "Curso no actualizado" })
    }
}

export function deleteCourse(req: Request, res: Response) {
    const id = parseInt(req.params.id)
    const course = service.deleteCourse(id)
    if (course) {
        res.status(204).send()
    } else {
        res.status(400).json({ message: "Curso no eliminado" })
    }
}