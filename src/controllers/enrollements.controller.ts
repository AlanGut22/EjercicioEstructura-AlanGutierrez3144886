import { Request, Response } from "express"
import { EnrollementService } from "../services/enrollements.service"
import { Enrollement } from "../models/enrollement.model"

const service = new EnrollementService()

export function getAllEnrollements(req: Request, res: Response) {
    const enrollements = service.getEnrollements()
    res.status(200).json(enrollements)
}

export function getEnrollementById(req: Request, res: Response) {
    const id = parseInt(req.params.id)
    const enrollement = service.getEnrollementById(id)
    if (enrollement) {
        res.status(200).json(enrollement)
    } else {
        res.status(404).json({ message: "Curso no encontrado" })
    }
}

export function createEnrollement(req: Request, res: Response) {
    const body: Enrollement = req.body;
    const enrollement = service.createEnrollement(body)
    if (enrollement) {
        res.status(201).json({ body })
    } else {
        res.status(400).json({ message: "Curso no encontrado" })
    }
}

export function updateEnrollement(req: Request, res: Response) {
    const id = parseInt(req.params.id);
    const body: Partial<Enrollement> = req.body;
    const enrollement = service.updateEnrollement(id, body)
    if (enrollement) {
        res.status(204).send()
    } else {
        res.status(400).json({ message: "Curso no actualizado" })
    }
}

export function deleteEnrollement(req: Request, res: Response) {
    const id = parseInt(req.params.id)
    const enrollement = service.deleteEnrollement(id)
    if (enrollement) {
        res.status(204).send()
    } else {
        res.status(400).json({ message: "Curso no eliminado" })
    }
}