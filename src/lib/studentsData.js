
import { getStoredData, storeData } from './storage';

const STUDENTS_KEY = 'students';

export const getStudents = () => {
  return getStoredData(STUDENTS_KEY, [
    {
      id: 1,
      firstName: "أحمد",
      lastName: "محمد",
      email: "ahmed@example.com",
      specialization: "علوم الحاسوب",
      year: "الثالثة",
      registrationNumber: "CS2023001",
      projectTitle: "تطبيق ذكي للتعلم عن بعد",
      projectStatus: "تم التسليم",
      discussionDate: "2025-09-15"
    },
    {
      id: 2,
      firstName: "سارة",
      lastName: "علي",
      email: "sara@example.com",
      specialization: "هندسة البرمجيات",
      year: "الرابعة",
      registrationNumber: "SE2022015",
      projectTitle: "منصة لإدارة المشاريع الطلابية",
      projectStatus: "لم يتم التسليم",
      discussionDate: null
    },
    {
      id: 3,
      firstName: "محمد",
      lastName: "أحمد",
      email: "mohamed@example.com",
      specialization: "نظم المعلومات",
      year: "الثانية",
      registrationNumber: "IS2024022",
      projectTitle: "نظام محاسبة للشركات الصغيرة",
      projectStatus: "تم التسليم",
      discussionDate: "2025-09-20"
    }
  ]);
};

export const saveStudents = (students) => {
  storeData(STUDENTS_KEY, students);
};

export const addStudent = (student) => {
  const students = getStudents();
  const newStudent = {
    ...student,
    id: Date.now(),
    projectStatus: student.projectStatus || "لم يتم التسليم",
    discussionDate: student.discussionDate || null
  };
  const updatedStudents = [...students, newStudent];
  saveStudents(updatedStudents);
  return newStudent;
};

export const updateStudent = (updatedStudent) => {
  const students = getStudents();
  const updatedStudents = students.map(student =>
    student.id === updatedStudent.id ? updatedStudent : student
  );
  saveStudents(updatedStudents);
  return updatedStudent;
};

export const deleteStudent = (studentId) => {
  const students = getStudents();
  const updatedStudents = students.filter(student => student.id !== studentId);
  saveStudents(updatedStudents);
};

export const updateStudentProjectStatus = (studentId, projectStatus, discussionDate) => {
  const students = getStudents();
  const updatedStudents = students.map(student => {
    if (student.id === studentId) {
      return { ...student, projectStatus, discussionDate: projectStatus === "تم التسليم" ? discussionDate : null };
    }
    return student;
  });
  saveStudents(updatedStudents);
};
