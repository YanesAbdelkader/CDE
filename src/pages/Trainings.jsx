
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { PlusCircle, Edit, Trash2, UserPlus, UserMinus, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";
import { getTrainings, addTraining, updateTraining, deleteTraining, getStudents, addStudentToTraining, removeStudentFromTraining } from "@/lib/data";

const Trainings = () => {
  const [trainings, setTrainings] = useState([]);
  const [allStudents, setAllStudents] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAttendeesModalOpen, setIsAttendeesModalOpen] = useState(false);
  const [currentTraining, setCurrentTraining] = useState(null);
  const [selectedTrainingForAttendees, setSelectedTrainingForAttendees] = useState(null);
  const [formData, setFormData] = useState({ title: "", date: "", duration: "" });
  const { toast } = useToast();

  useEffect(() => {
    setTrainings(getTrainings());
    setAllStudents(getStudents());
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (currentTraining) {
      updateTraining({ ...currentTraining, ...formData });
      toast({ title: "تم تحديث الدورة", description: "تم تحديث بيانات الدورة التدريبية بنجاح." });
    } else {
      addTraining(formData);
      toast({ title: "تم إضافة الدورة", description: "تمت إضافة الدورة التدريبية بنجاح." });
    }
    setTrainings(getTrainings());
    setIsModalOpen(false);
    setCurrentTraining(null);
    setFormData({ title: "", date: "", duration: "" });
  };

  const openAddModal = () => {
    setCurrentTraining(null);
    setFormData({ title: "", date: "", duration: "" });
    setIsModalOpen(true);
  };

  const openEditModal = (training) => {
    setCurrentTraining(training);
    setFormData(training);
    setIsModalOpen(true);
  };

  const handleDelete = (trainingId) => {
    deleteTraining(trainingId);
    setTrainings(getTrainings());
    toast({ title: "تم حذف الدورة", description: "تم حذف الدورة التدريبية بنجاح.", variant: "destructive" });
  };

  const openAttendeesModal = (training) => {
    setSelectedTrainingForAttendees(training);
    setIsAttendeesModalOpen(true);
  };

  const handleAddStudentToTraining = (studentId) => {
    if (selectedTrainingForAttendees) {
      addStudentToTraining(selectedTrainingForAttendees.id, studentId);
      setTrainings(getTrainings()); // Refresh trainings to reflect changes
      // Update selectedTrainingForAttendees to reflect new attendees list
      const updatedTraining = getTrainings().find(t => t.id === selectedTrainingForAttendees.id);
      setSelectedTrainingForAttendees(updatedTraining);
      toast({ title: "تم إضافة الطالب", description: "تم إضافة الطالب إلى الدورة بنجاح." });
    }
  };
  
  const handleRemoveStudentFromTraining = (studentId) => {
    if (selectedTrainingForAttendees) {
      removeStudentFromTraining(selectedTrainingForAttendees.id, studentId);
      setTrainings(getTrainings()); // Refresh trainings
      const updatedTraining = getTrainings().find(t => t.id === selectedTrainingForAttendees.id);
      setSelectedTrainingForAttendees(updatedTraining);
      toast({ title: "تم إزالة الطالب", description: "تم إزالة الطالب من الدورة بنجاح." });
    }
  };

  const getStudentName = (studentId) => {
    const student = allStudents.find(s => s.id === studentId);
    return student ? `${student.firstName} ${student.lastName}` : "طالب غير معروف";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">الدورات التدريبية</h1>
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogTrigger asChild>
            <Button onClick={openAddModal} className="gradient-bg text-white">
              <PlusCircle className="ml-2 h-5 w-5" />
              إضافة دورة جديدة
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{currentTraining ? "تعديل بيانات الدورة" : "إضافة دورة جديدة"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="title" className="text-right col-span-1">عنوان الدورة</Label>
                <Input id="title" name="title" value={formData.title} onChange={handleInputChange} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="date" className="text-right col-span-1">التاريخ</Label>
                <Input id="date" name="date" type="date" value={formData.date} onChange={handleInputChange} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="duration" className="text-right col-span-1">المدة</Label>
                <Input id="duration" name="duration" value={formData.duration} onChange={handleInputChange} className="col-span-3" required />
              </div>
              <DialogFooter>
                <Button type="submit" className="gradient-bg text-white">{currentTraining ? "حفظ التعديلات" : "إضافة الدورة"}</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>عنوان الدورة</TableHead>
              <TableHead>التاريخ</TableHead>
              <TableHead>المدة</TableHead>
              <TableHead>عدد الحاضرين</TableHead>
              <TableHead>إجراءات</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {trainings.map((training) => (
              <TableRow key={training.id} className="hover:bg-gray-50">
                <TableCell>{training.title}</TableCell>
                <TableCell>{new Date(training.date).toLocaleDateString('ar-EG')}</TableCell>
                <TableCell>{training.duration}</TableCell>
                <TableCell>{(training.attendees || []).length}</TableCell>
                <TableCell>
                  <div className="flex space-x-2 space-x-reverse">
                    <Button variant="outline" size="sm" onClick={() => openAttendeesModal(training)}>
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => openEditModal(training)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="destructive" size="sm" onClick={() => handleDelete(training.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {trainings.length === 0 && (
          <p className="text-center py-4 text-gray-500">لا توجد دورات تدريبية حالياً.</p>
        )}
      </div>

      {/* Attendees Modal */}
      <Dialog open={isAttendeesModalOpen} onOpenChange={setIsAttendeesModalOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>حضور دورة: {selectedTrainingForAttendees?.title}</DialogTitle>
            <DialogDescription>إدارة الطلبة الحاضرين في هذه الدورة.</DialogDescription>
          </DialogHeader>
          <div className="py-4 space-y-4">
            <div>
              <h3 className="font-semibold mb-2">الطلبة الحاضرون:</h3>
              {selectedTrainingForAttendees?.attendees?.length > 0 ? (
                <ul className="space-y-1">
                  {selectedTrainingForAttendees.attendees.map(studentId => (
                    <li key={studentId} className="flex justify-between items-center p-2 bg-gray-100 rounded">
                      <span>{getStudentName(studentId)}</span>
                      <Button variant="ghost" size="sm" onClick={() => handleRemoveStudentFromTraining(studentId)}>
                        <UserMinus className="h-4 w-4 text-red-500" />
                      </Button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-500">لا يوجد طلبة مسجلون في هذه الدورة بعد.</p>
              )}
            </div>
            <div>
              <h3 className="font-semibold mb-2">إضافة طالب للدورة:</h3>
              <div className="max-h-60 overflow-y-auto border rounded p-2">
                {allStudents
                  .filter(student => !(selectedTrainingForAttendees?.attendees || []).includes(student.id))
                  .map(student => (
                    <div key={student.id} className="flex justify-between items-center p-2 hover:bg-gray-50 rounded">
                      <span>{student.firstName} {student.lastName} ({student.registrationNumber})</span>
                      <Button variant="ghost" size="sm" onClick={() => handleAddStudentToTraining(student.id)}>
                        <UserPlus className="h-4 w-4 text-green-500" />
                      </Button>
                    </div>
                ))}
                {allStudents.filter(student => !(selectedTrainingForAttendees?.attendees || []).includes(student.id)).length === 0 && (
                    <p className="text-sm text-gray-500">جميع الطلبة مسجلون بالفعل أو لا يوجد طلبة لإضافتهم.</p>
                )}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAttendeesModalOpen(false)}>إغلاق</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
};

export default Trainings;
