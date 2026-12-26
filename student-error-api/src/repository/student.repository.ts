export interface Student {
    id: number,
    name: string,
    email: string
}

const createStudentRepository = () => {
    const students: Student[] = []
    let nextId: number = 1

    const findAll = async (): Promise<Student[] | null> => {
        return [ ...students ]
    }
    const findById = async (id: number): Promise<Student | null> => {
        return students.find(student => student.id === id) ?? null;
    }
    const findByEmail = async (email: string): Promise<Student | null> => {
        return students.find(student => student.email === email) ?? null
    }
    const createStudent = async (data: Omit<Student, "id">): Promise<Student> => {
        const student = {
            id: nextId++,
            ...data
        }
        students.push(student)

        return student
    }
    return {
        findAll,
        findByEmail,
        findById,
        createStudent
    }
}

export default createStudentRepository