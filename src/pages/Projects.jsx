
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FileText, Edit, CalendarDays, Filter, Search } from "lucide-react";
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { getStudents, updateStudentProjectStatus } from "@/lib/data";

const Projects = () => {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("الكل");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentStudent, setCurrentStudent] = useState(null);
  const [projectStatus, setProjectStatus] = useState("");
  const [discussionDate, setDiscussionDate] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    const allStudents = getStudents();
    setStudents(allStudents);
  }, []);

  useEffect(() => {
    let currentFiltered = students;
    if (searchTerm) {
      currentFiltered = currentFiltered.filter(student =>
        `${student.firstName} ${student.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (student.projectTitle && student.projectTitle.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    if (filterStatus !== "الكل") {
      currentFiltered = currentFiltered.filter(student => student.projectStatus === filterStatus);
    }
    setFilteredStudents(currentFiltered);
  }, [students, searchTerm, filterStatus]);

  const openEditModal = (student) => {
    setCurrentStudent(student);
    setProjectStatus(student.projectStatus || "لم يتم التسليم");
    setDiscussionDate(student.discussionDate || "");
    setIsModalOpen(true);
  };

  const handleSaveChanges = () => {
    if (!currentStudent) return;
    updateStudentProjectStatus(currentStudent.id, projectStatus, projectStatus === "تم التسليم" ? discussionDate : null);
    setStudents(getStudents()); // Refresh students list
    setIsModalOpen(false);
    toast({ title: "تم تحديث المشروع", description: "تم تحديث حالة المشروع وموعد المناقشة بنجاح." });
  };

  const projectStatusOptions = ["الكل", "تم التسليم", "لم يتم التسليم", "قيد المراجعة"];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <h1 className="text-3xl font-bold">إدارة المشاريع</h1>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <div className="relative w-full sm:w-auto">
            <Input
              type="text"
              placeholder="ابحث عن طالب أو مشروع..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-full"
            />
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          </div>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <Filter className="ml-2 h-4 w-4 opacity-50" />
              <SelectValue placeholder="تصفية حسب الحالة" />
            </SelectTrigger>
            <SelectContent>
              {projectStatusOptions.map(status => (
                <SelectItem key={status} value={status}>{status}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-6 w-6 text-primary" />
            <span>قائمة المشاريع وحالاتها</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>اسم الطالب</TableHead>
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
                    <TableCell>
                      {student.discussionDate ? new Date(student.discussionDate).toLocaleDateString('ar-EG') : 
                       (student.projectStatus === "تم التسليم" ? "لم يحدد بعد" : "-")}
                    </TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm" onClick={() => openEditModal(student)}>
                        <Edit className="ml-1 h-4 w-4" />
                        تعديل
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {filteredStudents.length === 0 && (
            <p className="text-center py-4 text-gray-500">لا توجد مشاريع تطابق معايير البحث أو التصفية.</p>
          )}
        </CardContent>
      </Card>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>تعديل حالة المشروع</DialogTitle>
          </DialogHeader>
          {currentStudent && (
            <div className="grid gap-4 py-4">
              <p>الطالب: <strong>{currentStudent.firstName} {currentStudent.lastName}</strong></p>
              <p>المشروع: <strong>{currentStudent.projectTitle || "غير محدد"}</strong></p>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="projectStatusModal" className="text-right col-span-1">حالة المشروع</Label>
                <Select value={projectStatus} onValueChange={setProjectStatus}>
                  <SelectTrigger id="projectStatusModal" className="col-span-3">
                    <SelectValue placeholder="اختر الحالة" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="لم يتم التسليم">لم يتم التسليم</SelectItem>
                    <SelectItem value="قيد المراجعة">قيد المراجعة</SelectItem>
                    <SelectItem value="تم التسليم">تم التسليم</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {projectStatus === "تم التسليم" && (
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="discussionDateModal" className="text-right col-span-1">
                    <CalendarDays className="inline ml-1 h-4 w-4" />
                    تاريخ المناقشة
                  </Label>
                  <Input
                    id="discussionDateModal"
                    type="date"
                    value={discussionDate}
                    onChange={(e) => setDiscussionDate(e.target.value)}
                    className="col-span-3"
                  />
                </div>
              )}
            </div>
          )}
          <DialogFooter>
            <Button onClick={handleSaveChanges} className="gradient-bg text-white">حفظ التغييرات</Button>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>إلغاء</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
};

export default Projects;
