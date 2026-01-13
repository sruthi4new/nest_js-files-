import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class StudentService {
    private students = [
        {id: 1, name:"B Sruthi", age: 22},
        {id: 2, name:"Y Dinesh", age: 29},
        {id: 3, name:"Y Yogesh", age: 28},
        {id: 3, name:"P Sanjana", age: 14},
        {id: 3, name:"P Jhanavi", age: 9}
    ];

    getAllStudents(){
        return this.students;
    }

    getStudentById(id:number){
        const student = this.students.find((s)=> s.id===id);
        if(!student)throw new NotFoundException('student not found');
        return student;
    }

    // POST
    createStudent(data:{ name:string, age:number}){
        const newStudent = {
            id: Date.now(),
            ...data
        };
        this.students.push(newStudent);
        return newStudent;
    }

    // PUT
    updateStudent(id: number, data: {name:string, age:number}){
        const student = this.getStudentById(id);

        student.name = data.name,
        student.age = data.age
        return student;
    }

    // PATCH
    patchStudent(id:number, data:Partial<{name:string , age:number}>){
        const student = this.getStudentById(id);
        Object.assign(student, data);
        return student;

    }

    // DELETE
    deleteStudent(id: number){
        const student = this.getStudentById(id);
    this.students = this.students.filter((s)=> s.id !== id);
        // if(index === -1) throw new NotFoundException('student not found');
        // const deleted = this.students.splice(index,1)
        // return {message:'student deleted', student:deleted[0]};
        return {
            message:"student deleted",
            student
        }
    }
}

