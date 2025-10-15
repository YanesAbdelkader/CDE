
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Users, BookOpen, Briefcase, TrendingUp, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getStudents, getTrainings, getMentors } from "@/lib/data";

const Dashboard = () => {
  const [stats, setStats] = useState({
    students: 0,
    trainings: 0,
    mentors: 0,
    projectsSubmitted: 0,
    projectsPending: 0,
  });

  useEffect(() => {
    const studentsData = getStudents();
    const trainingsData = getTrainings();
    const mentorsData = getMentors();
    
    const projectsSubmitted = studentsData.filter(s => s.projectStatus === "تم التسليم").length;
    const projectsPending = studentsData.filter(s => s.projectStatus === "لم يتم التسليم").length;

    setStats({
      students: studentsData.length,
      trainings: trainingsData.length,
      mentors: mentorsData.length,
      projectsSubmitted,
      projectsPending,
    });
  }, []);

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col">
        <h1 className="text-3xl font-bold text-gray-900">لوحة التحكم</h1>
        <p className="text-gray-500 mt-1">مرحباً بك في نظام إدارة حاضنة الأعمال</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <motion.div
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <Card className="card-hover">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-medium text-gray-500">الطلبة</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center">
                <div className="text-3xl font-bold">{stats.students}</div>
                <div className="p-2 bg-blue-100 rounded-full">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <Card className="card-hover">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-medium text-gray-500">الدورات التدريبية</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center">
                <div className="text-3xl font-bold">{stats.trainings}</div>
                <div className="p-2 bg-green-100 rounded-full">
                  <BookOpen className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.3, delay: 0.3 }}
        >
          <Card className="card-hover">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-medium text-gray-500">المدربون والممونون</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center">
                <div className="text-3xl font-bold">{stats.mentors}</div>
                <div className="p-2 bg-purple-100 rounded-full">
                  <Briefcase className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.3, delay: 0.4 }}
        >
          <Card className="card-hover">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-medium text-gray-500">المشاريع المسلمة</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center">
                <div className="text-3xl font-bold">{stats.projectsSubmitted}</div>
                <div className="p-2 bg-teal-100 rounded-full">
                  <FileText className="h-6 w-6 text-teal-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
        
        <motion.div
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.3, delay: 0.5 }}
        >
          <Card className="card-hover">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-medium text-gray-500">المشاريع قيد التسليم</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center">
                <div className="text-3xl font-bold">{stats.projectsPending}</div>
                <div className="p-2 bg-orange-100 rounded-full">
                  <TrendingUp className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>آخر الطلبة المسجلين</CardTitle>
            </CardHeader>
            <CardContent>
              {getStudents().slice(0, 3).map(student => (
                <div key={student.id} className="flex items-center justify-between py-2 border-b last:border-b-0">
                  <p>{student.firstName} {student.lastName}</p>
                  <p className="text-sm text-gray-500">{student.specialization}</p>
                </div>
              ))}
               {getStudents().length === 0 && (
                <p className="text-gray-500">لا يوجد طلبة مسجلون حالياً.</p>
              )}
            </CardContent>
          </Card>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>الدورات القادمة</CardTitle>
            </CardHeader>
            <CardContent>
              {getTrainings().filter(t => new Date(t.date) > new Date()).slice(0, 3).map(training => (
                <div key={training.id} className="flex items-center justify-between py-2 border-b last:border-b-0">
                  <p>{training.title}</p>
                  <p className="text-sm text-gray-500">{new Date(training.date).toLocaleDateString('ar-EG')}</p>
                </div>
              ))}
              {getTrainings().filter(t => new Date(t.date) > new Date()).length === 0 && (
                <p className="text-gray-500">لا توجد دورات قادمة حالياً.</p>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
