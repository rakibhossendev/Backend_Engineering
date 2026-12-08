export interface StudentDataType{
    id?: number;
    name: string;
    email: string;
  
}

export function createStudentRepositories(){
    const students: StudentDataType[] = [];
    let nextId = 1;

    async function findByEmail(email: string){
        return students.find((student: StudentDataType) => student.email === email) || null
    }

    async function createData(data: StudentDataType):Promise<StudentDataType>{
        const student = {
            id: nextId++,
            ...data,
        }


        students.push(student)

        return student
    }



    async function findAll(){
        return [...students]
    }

    return {
        findByEmail,
        createData,
        findAll
    }
}