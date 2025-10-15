
import { getStoredData, storeData } from './storage';

const TRAININGS_KEY = 'trainings';

export const getTrainings = () => {
  return getStoredData(TRAININGS_KEY, [
    {
      id: 1,
      title: "أساسيات ريادة الأعمال",
      date: "2025-06-15",
      duration: "5 أيام",
      attendees: [1, 2]
    },
    {
      id: 2,
      title: "تطوير نموذج العمل التجاري",
      date: "2025-07-10",
      duration: "3 أيام",
      attendees: [2, 3]
    },
    {
      id: 3,
      title: "التسويق الرقمي للمشاريع الناشئة",
      date: "2025-08-05",
      duration: "4 أيام",
      attendees: [1, 3]
    }
  ]);
};

export const saveTrainings = (trainings) => {
  storeData(TRAININGS_KEY, trainings);
};

export const addTraining = (training) => {
  const trainings = getTrainings();
  const newTraining = {
    ...training,
    id: Date.now(),
    attendees: training.attendees || []
  };
  const updatedTrainings = [...trainings, newTraining];
  saveTrainings(updatedTrainings);
  return newTraining;
};

export const updateTraining = (updatedTraining) => {
  const trainings = getTrainings();
  const updatedTrainings = trainings.map(training =>
    training.id === updatedTraining.id ? updatedTraining : training
  );
  saveTrainings(updatedTrainings);
  return updatedTraining;
};

export const deleteTraining = (trainingId) => {
  const trainings = getTrainings();
  const updatedTrainings = trainings.filter(training => training.id !== trainingId);
  saveTrainings(updatedTrainings);
};

export const addStudentToTraining = (trainingId, studentId) => {
  const trainings = getTrainings();
  const updatedTrainings = trainings.map(training => {
    if (training.id === trainingId) {
      const attendees = training.attendees || [];
      if (!attendees.includes(studentId)) {
        return {
          ...training,
          attendees: [...attendees, studentId]
        };
      }
    }
    return training;
  });
  saveTrainings(updatedTrainings);
};

export const removeStudentFromTraining = (trainingId, studentId) => {
  const trainings = getTrainings();
  const updatedTrainings = trainings.map(training => {
    if (training.id === trainingId) {
      return {
        ...training,
        attendees: (training.attendees || []).filter(id => id !== studentId)
      };
    }
    return training;
  });
  saveTrainings(updatedTrainings);
};
