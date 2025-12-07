import { Enrollement } from "../models/enrollement.model";

export class EnrollementService {

    private enrollements: Enrollement[] = [
        {
            id: 1,
            studentId: "1",
            courseId: "CS101"
        },
        {
            id: 2,
            studentId: "2",
            courseId: "DB202"
        },
        {
            id: 3,
            studentId: "3",
            courseId: "WD303"
        },
        {
            id: 4,
            studentId: "1",
            courseId: "DB202"
        },
        {
            id: 5,
            studentId: "4",
            courseId: "CS101"
        }
    ]

    getEnrollements() {
        return this.enrollements
    }

    getEnrollementById(id: number) {
        return this.enrollements.find(enrollement => enrollement.id === id)
    }

    createEnrollement(body: Enrollement) {
        body.id = this.enrollements.length + 1
        return this.enrollements.push(body)
    }

    updateEnrollement(id: number, body: Partial<Enrollement>) {
        return this.enrollements = this.enrollements.map(enrollement => enrollement.id === id ? { ...enrollement, ...body } : enrollement)
    }

    deleteEnrollement(id: number) {
        return this.enrollements = this.enrollements.filter(enrollement => enrollement.id !== id);
    }
}