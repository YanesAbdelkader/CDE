
import { getStoredData, storeData } from './storage';

const MENTORS_KEY = 'mentors';

export const getMentors = () => {
  return getStoredData(MENTORS_KEY, [
    {
      id: 1,
      firstName: "خالد",
      lastName: "عبدالله",
      email: "khaled@example.com",
      phone: "0512345678",
      specialization: "تطوير الأعمال",
      type: "مدرب",
      organization: "شركة الابتكار للاستشارات"
    },
    {
      id: 2,
      firstName: "ليلى",
      lastName: "محمود",
      email: "layla@example.com",
      phone: "0598765432",
      specialization: "التمويل والاستثمار",
      type: "ممون",
      organization: "صندوق دعم المشاريع الناشئة"
    },
    {
      id: 3,
      firstName: "عمر",
      lastName: "سعيد",
      email: "omar@example.com",
      phone: "0567891234",
      specialization: "التسويق الرقمي",
      type: "مدرب",
      organization: "أكاديمية الإبداع"
    }
  ]);
};

export const saveMentors = (mentors) => {
  storeData(MENTORS_KEY, mentors);
};

export const addMentor = (mentor) => {
  const mentors = getMentors();
  const newMentor = {
    ...mentor,
    id: Date.now()
  };
  const updatedMentors = [...mentors, newMentor];
  saveMentors(updatedMentors);
  return newMentor;
};

export const updateMentor = (updatedMentor) => {
  const mentors = getMentors();
  const updatedMentors = mentors.map(mentor =>
    mentor.id === updatedMentor.id ? updatedMentor : mentor
  );
  saveMentors(updatedMentors);
  return updatedMentor;
};

export const deleteMentor = (mentorId) => {
  const mentors = getMentors();
  const updatedMentors = mentors.filter(mentor => mentor.id !== mentorId);
  saveMentors(updatedMentors);
};
