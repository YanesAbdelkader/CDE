
import { getStoredData, storeData } from './storage';

const ATTENDANCE_KEY = 'attendanceRecords';

export const getAttendanceRecords = () => {
  return getStoredData(ATTENDANCE_KEY, []);
};

export const saveAttendanceRecords = (records) => {
  storeData(ATTENDANCE_KEY, records);
};

export const addAttendanceRecord = (record) => {
  const records = getAttendanceRecords();
  const newRecord = {
    ...record,
    id: Date.now(),
    date: new Date().toISOString().split('T')[0] 
  };
  const updatedRecords = [...records, newRecord];
  saveAttendanceRecords(updatedRecords);
  return newRecord;
};

export const getAttendanceForTraining = (trainingId) => {
  const records = getAttendanceRecords();
  return records.filter(record => record.trainingId === trainingId);
};

export const markAttendance = (trainingId, personId, personType, status) => {
  let records = getAttendanceRecords();
  const today = new Date().toISOString().split('T')[0];
  
  const existingRecordIndex = records.findIndex(
    rec => rec.trainingId === trainingId && 
           rec.personId === personId && 
           rec.personType === personType && 
           rec.date === today
  );

  if (existingRecordIndex !== -1) {
    records[existingRecordIndex].status = status;
  } else {
    records.push({
      id: Date.now(),
      trainingId,
      personId,
      personType, 
      date: today,
      status 
    });
  }
  saveAttendanceRecords(records);
};

export const getAttendanceStatus = (trainingId, personId, personType) => {
  const records = getAttendanceRecords();
  const today = new Date().toISOString().split('T')[0];
  const record = records.find(
    rec => rec.trainingId === trainingId && 
           rec.personId === personId && 
           rec.personType === personType && 
           rec.date === today
  );
  return record ? record.status : null; 
};
