import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Put } from '@nestjs/common';
import { StudentService } from './student.service';

@Controller('student')
export class StudentController {
    constructor(private readonly studentService : StudentService){

    };
    @Get()
    getAll(){
        return this.studentService.getAllStudents();
    }

    @Get(':id')
    getOne(@Param('id') id:string){
        return this.studentService.getStudentById(Number(id));
    }

    @Post()
    create(@Body() body: { name:string, age:number}){
        return this.studentService.createStudent(body);
    }

    @Put(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() body:{name:string, age:number}){
        return this.studentService.updateStudent(id,body);
    }

    @Patch(':id')
    patch(@Param('id', ParseIntPipe) id:number, @Body() body:Partial<{name:string, age:number}>){
        return this.studentService.patchStudent(id,body);
    }

    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id:number){
        return this.studentService.deleteStudent(id);
    }
    
}
