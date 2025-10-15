
import { 
    getStudents as getStudentsData, 
    saveStudents as saveStudentsData, 
    addStudent as addStudentData, 
    updateStudent as updateStudentData, 
    deleteStudent as deleteStudentData,
    updateStudentProjectStatus as updateStudentProjectStatusData
} from './studentsData';

import { 
    getTrainings as getTrainingsData, 
    saveTrainings as saveTrainingsData, 
    addTraining as addTrainingData, 
    updateTraining as updateTrainingData, 
    deleteTraining as deleteTrainingData,
    addStudentToTraining as addStudentToTrainingData,
    removeStudentFromTraining as removeStudentFromTrainingData
} from './trainingsData';

import { 
    getMentors as getMentorsData, 
    saveMentors as saveMentorsData, 
    addMentor as addMentorData, 
    updateMentor as updateMentorData, 
    deleteMentor as deleteMentorData 
} from './mentorsData';

import { 
    getAttendanceRecords as getAttendanceRecordsData, 
    saveAttendanceRecords as saveAttendanceRecordsData, 
    addAttendanceRecord as addAttendanceRecordData, 
    getAttendanceForTraining as getAttendanceForTrainingData,
    markAttendance as markAttendanceData,
    getAttendanceStatus as getAttendanceStatusData
} from './attendanceData';


export const getStudents = getStudentsData;
export const saveStudents = saveStudentsData;
export const addStudent = addStudentData;
export const updateStudent = updateStudentData;
export const deleteStudent = deleteStudentData;
export const updateStudentProjectStatus = updateStudentProjectStatusData;

export const getTrainings = getTrainingsData;
export const saveTrainings = saveTrainingsData;
export const addTraining = addTrainingData;
export const updateTraining = updateTrainingData;
export const deleteTraining = deleteTrainingData;
export const addStudentToTraining = addStudentToTrainingData;
export const removeStudentFromTraining = removeStudentFromTrainingData;

export const getMentors = getMentorsData;
export const saveMentors = saveMentorsData;
export const addMentor = addMentorData;
export const updateMentor = updateMentorData;
export const deleteMentor = deleteMentorData;

export const getAttendanceRecords = getAttendanceRecordsData;
export const saveAttendanceRecords = saveAttendanceRecordsData;
export const addAttendanceRecord = addAttendanceRecordData;
export const getAttendanceForTraining = getAttendanceForTrainingData;
export const markAttendance = markAttendanceData;
export const getAttendanceStatus = getAttendanceStatusData;
