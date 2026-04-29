import { createServer, Model, Response } from 'miragejs';

export function makeServer({ environment = 'development' } = {}) {
  let server = createServer({
    environment,

    models: {
      course: Model,
      student: Model,
      exam: Model,
    },

    seeds(server: any) {
      const storedCourses = localStorage.getItem('mirage-courses');
      const storedStudents = localStorage.getItem('mirage-students');
      const storedExams = localStorage.getItem('mirage-exams');

      if (storedCourses) {
        JSON.parse(storedCourses).forEach((course: any) => {
          server.create('course', course);
        });
      }

      if (storedStudents) {
        JSON.parse(storedStudents).forEach((student: any) => {
          server.create('student', student);
        });
      }

      if (storedExams) {
        JSON.parse(storedExams).forEach((exam: any) => {
          server.create('exam', exam);
        });
      }
    },

  routes() {
      this.namespace = 'api';

      // 3.2 Courses
      this.get('/courses', (schema: any) => {
        return schema.all('course').models;
      });
      
      this.post('/courses', (schema: any, request: any) => {
        let attrs = JSON.parse(request.requestBody);
        let course = schema.create('course', attrs);
        localStorage.setItem('mirage-courses', JSON.stringify(schema.all('course').models));
        return course;
      });

      this.patch('/courses/:id', (schema: any, request: any) => {
        let newAttrs = JSON.parse(request.requestBody);
        let id = request.params.id;
        let course = schema.find('course', id);
        
        if (!course) return new Response(404);
        
        course.update(newAttrs);
        localStorage.setItem('mirage-courses', JSON.stringify(schema.all('course').models));
        return course;
      });

      this.delete('/courses/:id', (schema: any, request: any) => {
        let id = request.params.id;
        schema.find('course', id)?.destroy();
        localStorage.setItem('mirage-courses', JSON.stringify(schema.all('course').models));
        return new Response(204);
      });

      // 3.3 Students
      this.get('/students', (schema: any) => {
        return schema.all('student').models;
      });
      
      this.post('/students', (schema: any, request: any) => {
        let attrs = JSON.parse(request.requestBody);
        let student = schema.create('student', attrs);
        localStorage.setItem('mirage-students', JSON.stringify(schema.all('student').models));
        return student;
      });

      this.patch('/students/:id', (schema: any, request: any) => {
        let newAttrs = JSON.parse(request.requestBody);
        let id = request.params.id;
        let student = schema.find('student', id);
        
        if (!student) return new Response(404);
        
        student.update(newAttrs);
        localStorage.setItem('mirage-students', JSON.stringify(schema.all('student').models));
        return student;
      });

      this.delete('/students/:id', (schema: any, request: any) => {
        let id = request.params.id;
        schema.find('student', id)?.destroy();
        localStorage.setItem('mirage-students', JSON.stringify(schema.all('student').models));
        return new Response(204);
      });

      // 3.4 Exams
      this.get('/exams', (schema: any) => {
        return schema.all('exam').models;
      });

      this.post('/exams', (schema: any, request: any) => {
        let attrs = JSON.parse(request.requestBody);

        let courseExists = schema.where('course', { courseCode: attrs.courseCode }).length > 0;
        let studentExists = schema.where('student', { studentNumber: attrs.studentNumber }).length > 0;

        if (!courseExists || !studentExists) {
          return new Response(400, {}, { message: 'Yanlış dərs kodu və ya şagird nömrəsi.' });
        }

        let exam = schema.create('exam', attrs);
        localStorage.setItem('mirage-exams', JSON.stringify(schema.all('exam').models));
        return exam;
      });

      this.patch('/exams/:id', (schema: any, request: any) => {
        let attrs = JSON.parse(request.requestBody);
        let id = request.params.id;
        let exam = schema.find('exam', id);

        if (!exam) return new Response(404);

        if (attrs.courseCode && schema.where('course', { courseCode: attrs.courseCode }).length === 0) {
          return new Response(400, {}, { message: 'Yanlış dərs kodu.' });
        }
        if (attrs.studentNumber && schema.where('student', { studentNumber: attrs.studentNumber }).length === 0) {
          return new Response(400, {}, { message: 'Yanlış şagird nömrəsi.' });
        }

        exam.update(attrs);
        localStorage.setItem('mirage-exams', JSON.stringify(schema.all('exam').models));
        return exam;
      });

      this.delete('/exams/:id', (schema: any, request: any) => {
        let id = request.params.id;
        schema.find('exam', id)?.destroy();
        localStorage.setItem('mirage-exams', JSON.stringify(schema.all('exam').models));
        return new Response(204);
      });
    }
  });

  return server;
}