
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { PlusCircle, Edit, Trash2, Search } from "lucide-react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { getStudents, addStudent, updateStudent, deleteStudent } from "@/lib/data";

const Students = () => {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentStudent, setCurrentStudent] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    specialization: "",
    year: "",
    registrationNumber: "",
    projectTitle: "",
    projectStatus: "لم يتم التسليم",
    discussionDate: ""
  });
  const { toast } = useToast();

  useEffect(() => {
    setStudents(getStudents());
  }, []);

  const filteredStudents = students.filter(student =>
    `${student.firstName} ${student.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.registrationNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const studentData = {
      ...formData,
      discussionDate: formData.projectStatus === "تم التسليم" ? formData.discussionDate : null,
    };

    if (currentStudent) {
      updateStudent({ ...currentStudent, ...studentData });
      toast({ title: "تم تحديث الطالب", description: "تم تحديث بيانات الطالب بنجاح." });
    } else {
      addStudent(studentData);
      toast({ title: "تم إضافة الطالب", description: "تمت إضافة الطالب بنجاح." });
    }
    setStudents(getStudents());
    setIsModalOpen(false);
    setCurrentStudent(null);
    setFormData({ firstName: "", lastName: "", email: "", specialization: "", year: "", registrationNumber: "", projectTitle: "", projectStatus: "لم يتم التسليم", discussionDate: "" });
  };

  const openAddModal = () => {
    setCurrentStudent(null);
    setFormData({ firstName: "", lastName: "", email: "", specialization: "", year: "", registrationNumber: "", projectTitle: "", projectStatus: "لم يتم التسليم", discussionDate: "" });
    setIsModalOpen(true);
  };

  const openEditModal = (student) => {
    setCurrentStudent(student);
    setFormData({
      ...student,
      discussionDate: student.discussionDate || "" 
    });
    setIsModalOpen(true);
  };

  const handleDelete = (studentId) => {
    deleteStudent(studentId);
    setStudents(getStudents());
    toast({ title: "تم حذف الطالب", description: "تم حذف الطالب بنجاح.", variant: "destructive" });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">قائمة الطلبة</h1>
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogTrigger asChild>
            <Button onClick={openAddModal} className="gradient-bg text-white">
              <PlusCircle className="ml-2 h-5 w-5" />
              إضافة طالب جديد
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[525px]">
            <DialogHeader>
              <DialogTitle>{currentStudent ? "تعديل بيانات الطالب" : "إضافة طالب جديد"}</DialogTitle>
              <DialogDescription>
                {currentStudent ? "قم بتحديث معلومات الطالب." : "أدخل معلومات الطالب الجديد."}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="firstName" className="text-right col-span-1">الاسم الأول</Label>
                <Input id="firstName" name="firstName" value={formData.firstName} onChange={handleInputChange} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="lastName" className="text-right col-span-1">اللقب</Label>
                <Input id="lastName" name="lastName" value={formData.lastName} onChange={handleInputChange} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className="text-right col-span-1">البريد الإلكتروني</Label>
                <Input id="email" name="email" type="email" value={formData.email} onChange={handleInputChange} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="specialization" className="text-right col-span-1">التخصص</Label>
                <Input id="specialization" name="specialization" value={formData.specialization} onChange={handleInputChange} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="year" className="text-right col-span-1">السنة</Label>
                <Input id="year" name="year" value={formData.year} onChange={handleInputChange} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="registrationNumber" className="text-right col-span-1">رقم التسجيل</Label>
                <Input id="registrationNumber" name="registrationNumber" value={formData.registrationNumber} onChange={handleInputChange} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="projectTitle" className="text-right col-span-1">عنوان المشروع</Label>
                <Input id="projectTitle" name="projectTitle" value={formData.projectTitle} onChange={handleInputChange} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="projectStatus" className="text-right col-span-1">حالة المشروع</Label>
                <Select name="projectStatus" value={formData.projectStatus} onValueChange={(value) => handleSelectChange("projectStatus", value)}>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="اختر حالة المشروع" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="تم التسليم">تم التسليم</SelectItem>
                    <SelectItem value="لم يتم التسليم">لم يتم التسليم</SelectItem>
                    <SelectItem value="قيد المراجعة">قيد المراجعة</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {formData.projectStatus === "تم التسليم" && (
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="discussionDate" className="text-right col-span-1">تاريخ المناقشة</Label>
                  <Input id="discussionDate" name="discussionDate" type="date" value={formData.discussionDate} onChange={handleInputChange} className="col-span-3" />
                </div>
              )}
              <DialogFooter>
                <Button type="submit" className="gradient-bg text-white">{currentStudent ? "حفظ التعديلات" : "إضافة الطالب"}</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative">
        <Input
          type="text"
          placeholder="ابحث عن طالب..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
        <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>الاسم الكامل</TableHead>
              <TableHead>البريد الإلكتروني</TableHead>
              <TableHead>التخصص</TableHead>
              <TableHead>رقم التسجيل</TableHead>
              <TableHead>عنوان المشروع</TableHead>
              <TableHead>حالة المشروع</TableHead>
              <TableHead>تاريخ المناقشة</TableHead>
              <TableHead>إجراءات</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredStudents.map((student) => (
              <TableRow key={student.id} className="hover:bg-gray-50">
                <TableCell>{student.firstName} {student.lastName}</TableCell>
                <TableCell>{student.email}</TableCell>
                <TableCell>{student.specialization}</TableCell>
                <TableCell>{student.registrationNumber}</TableCell>
                <TableCell>{student.projectTitle || "غير محدد"}</TableCell>
                <TableCell>
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    student.projectStatus === "تم التسليم" ? "bg-green-100 text-green-700" :
                    student.projectStatus === "لم يتم التسليم" ? "bg-red-100 text-red-700" :
                    "bg-yellow-100 text-yellow-700"
                  }`}>
                    {student.projectStatus}
                  </span>
                </TableCell>
                <TableCell>{student.discussionDate ? new Date(student.discussionDate).toLocaleDateString('ar-EG') : "-"}</TableCell>
                <TableCell>
                  <div className="flex space-x-2 space-x-reverse">
                    <Button variant="outline" size="sm" onClick={() => openEditModal(student)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="destructive" size="sm" onClick={() => handleDelete(student.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {filteredStudents.length === 0 && (
          <p className="text-center py-4 text-gray-500">لا يوجد طلبة مطابقون لبحثك.</p>
        )}
      </div>
    </motion.div>
  );
};

export default Students;
