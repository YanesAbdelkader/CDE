
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle, XCircle, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { getTrainings, getStudents, getMentors, markAttendance, getAttendanceStatus } from "@/lib/data";

const Attendance = () => {
  const [trainings, setTrainings] = useState([]);
  const [students, setStudents] = useState([]);
  const [mentors, setMentors] = useState([]);
  const [selectedTrainingId, setSelectedTrainingId] = useState("");
  const [attendanceData, setAttendanceData] = useState([]);
  const { toast } = useToast();

  useEffect(() => {
    setTrainings(getTrainings());
    setStudents(getStudents());
    setMentors(getMentors().filter(m => m.type === 'مدرب')); 
  }, []);

  useEffect(() => {
    if (selectedTrainingId) {
      const training = trainings.find(t => t.id === parseInt(selectedTrainingId));
      if (training) {
        const trainingStudents = students.filter(s => (training.attendees || []).includes(s.id));
        
        const studentAttendance = trainingStudents.map(student => ({
          ...student,
          type: 'student',
          status: getAttendanceStatus(parseInt(selectedTrainingId), student.id, 'student')
        }));

        const mentorAttendance = mentors.map(mentor => ({
          ...mentor,
          type: 'mentor',
          status: getAttendanceStatus(parseInt(selectedTrainingId), mentor.id, 'mentor')
        }));
        
        setAttendanceData([...studentAttendance, ...mentorAttendance]);
      }
    } else {
      setAttendanceData([]);
    }
  }, [selectedTrainingId, trainings, students, mentors]);


  const handleMarkAttendance = (personId, personType, status) => {
    if (!selectedTrainingId) {
      toast({ title: "خطأ", description: "يرجى اختيار دورة تدريبية أولاً.", variant: "destructive" });
      return;
    }
    markAttendance(parseInt(selectedTrainingId), personId, personType, status);
    
    const updatedAttendanceData = attendanceData.map(person => 
      person.id === personId && person.type === personType 
      ? { ...person, status } 
      : person
    );
    setAttendanceData(updatedAttendanceData);
    toast({ title: "تم تسجيل الحضور", description: `تم تحديث حالة ${personType === 'student' ? 'الطالب' : 'المدرب'}.` });
  };

  const getPersonName = (person) => {
    return `${person.firstName} ${person.lastName}`;
  };

  const selectedTrainingDetails = trainings.find(t => t.id === parseInt(selectedTrainingId));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <h1 className="text-3xl font-bold">تسجيل الحضور والغيابات</h1>
        <div className="w-full sm:w-auto min-w-[250px]">
          <Select onValueChange={setSelectedTrainingId} value={selectedTrainingId}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="اختر دورة تدريبية..." />
            </SelectTrigger>
            <SelectContent>
              {trainings.map((training) => (
                <SelectItem key={training.id} value={training.id.toString()}>
                  {training.title} ({new Date(training.date).toLocaleDateString('ar-EG')})
                </SelectItem>
              ))}
               {trainings.length === 0 && <SelectItem value="no-trainings" disabled>لا توجد دورات متاحة</SelectItem>}
            </SelectContent>
          </Select>
        </div>
      </div>

      {selectedTrainingId && selectedTrainingDetails && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarDays className="h-6 w-6 text-primary" />
              <span>
                حضور دورة: {selectedTrainingDetails.title} - تاريخ اليوم: {new Date().toLocaleDateString('ar-EG')}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {attendanceData.length > 0 ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>الاسم الكامل</TableHead>
                      <TableHead>النوع</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>إجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {attendanceData.map((person) => (
                      <TableRow key={`${person.type}-${person.id}`} className="hover:bg-gray-50">
                        <TableCell>{getPersonName(person)}</TableCell>
                        <TableCell>{person.type === 'student' ? 'طالب' : 'مدرب'}</TableCell>
                        <TableCell>
                          {person.status === 'present' && <span className="text-green-600 font-semibold">حاضر</span>}
                          {person.status === 'absent' && <span className="text-red-600 font-semibold">غائب</span>}
                          {person.status === null && <span className="text-gray-500">لم يتم التسجيل</span>}
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2 space-x-reverse">
                            <Button
                              variant={person.status === 'present' ? "default" : "outline"}
                              size="sm"
                              onClick={() => handleMarkAttendance(person.id, person.type, 'present')}
                              className={person.status === 'present' ? "bg-green-500 hover:bg-green-600 text-white" : ""}
                            >
                              <CheckCircle className="ml-1 h-4 w-4" />
                              حاضر
                            </Button>
                            <Button
                              variant={person.status === 'absent' ? "destructive" : "outline"}
                              size="sm"
                              onClick={() => handleMarkAttendance(person.id, person.type, 'absent')}
                            >
                              <XCircle className="ml-1 h-4 w-4" />
                              غائب
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <p className="text-center py-4 text-gray-500">
                لا يوجد طلبة مسجلون في هذه الدورة أو لا يوجد مدربون لعرضهم.
              </p>
            )}
          </CardContent>
        </Card>
      )}

      {!selectedTrainingId && (
        <div className="text-center py-10">
          <CalendarDays className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">لم يتم اختيار دورة</h3>
          <p className="mt-1 text-sm text-gray-500">الرجاء اختيار دورة تدريبية من القائمة أعلاه لعرض وتسجيل الحضور.</p>
        </div>
      )}
    </motion.div>
  );
};

export default Attendance;
