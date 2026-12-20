// Synchronous Error.
function divide(a: number, b: number){
    if(b===0){
        throw new Error("Zero can't divide")
    }
    return a / b
}

// try{
//     const result = divide(1,0)
// }catch(err){
//     console.log("Error: ",err)
// }

const getStudent = async (): Promise<string> =>{
    throw new Error("Student not found");
}

const main = async (): Promise<void> => {
    try{
        const student = await getStudent()
        console.log(student);
    }catch(err){
        console.log(err);
    }
};
main()