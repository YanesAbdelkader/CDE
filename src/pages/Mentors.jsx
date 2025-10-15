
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
import { getMentors, addMentor, updateMentor, deleteMentor } from "@/lib/data";

const Mentors = () => {
  const [mentors, setMentors] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentMentor, setCurrentMentor] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    specialization: "",
    type: "مدرب", 
    organization: ""
  });
  const { toast } = useToast();

  useEffect(() => {
    setMentors(getMentors());
  }, []);

  const filteredMentors = mentors.filter(mentor =>
    `${mentor.firstName} ${mentor.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mentor.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mentor.specialization.toLowerCase().includes(searchTerm.toLowerCase())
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
    if (currentMentor) {
      updateMentor({ ...currentMentor, ...formData });
      toast({ title: "تم تحديث البيانات", description: "تم تحديث بيانات المدرب/الممون بنجاح." });
    } else {
      addMentor(formData);
      toast({ title: "تمت الإضافة", description: "تمت إضافة المدرب/الممون بنجاح." });
    }
    setMentors(getMentors());
    setIsModalOpen(false);
    setCurrentMentor(null);
    setFormData({ firstName: "", lastName: "", email: "", phone: "", specialization: "", type: "مدرب", organization: "" });
  };

  const openAddModal = () => {
    setCurrentMentor(null);
    setFormData({ firstName: "", lastName: "", email: "", phone: "", specialization: "", type: "مدرب", organization: "" });
    setIsModalOpen(true);
  };

  const openEditModal = (mentor) => {
    setCurrentMentor(mentor);
    setFormData(mentor);
    setIsModalOpen(true);
  };

  const handleDelete = (mentorId) => {
    deleteMentor(mentorId);
    setMentors(getMentors());
    toast({ title: "تم الحذف", description: "تم حذف المدرب/الممون بنجاح.", variant: "destructive" });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">المدربون والممونون</h1>
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogTrigger asChild>
            <Button onClick={openAddModal} className="gradient-bg text-white">
              <PlusCircle className="ml-2 h-5 w-5" />
              إضافة جديد
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[525px]">
            <DialogHeader>
              <DialogTitle>{currentMentor ? "تعديل بيانات" : "إضافة مدرب/ممون جديد"}</DialogTitle>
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
                <Label htmlFor="phone" className="text-right col-span-1">رقم الهاتف</Label>
                <Input id="phone" name="phone" value={formData.phone} onChange={handleInputChange} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="specialization" className="text-right col-span-1">التخصص</Label>
                <Input id="specialization" name="specialization" value={formData.specialization} onChange={handleInputChange} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="type" className="text-right col-span-1">النوع</Label>
                <Select name="type" value={formData.type} onValueChange={(value) => handleSelectChange("type", value)}>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="اختر النوع" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="مدرب">مدرب</SelectItem>
                    <SelectItem value="ممون">ممون</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="organization" className="text-right col-span-1">المؤسسة/الشركة</Label>
                <Input id="organization" name="organization" value={formData.organization} onChange={handleInputChange} className="col-span-3" />
              </div>
              <DialogFooter>
                <Button type="submit" className="gradient-bg text-white">{currentMentor ? "حفظ التعديلات" : "إضافة"}</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative">
        <Input
          type="text"
          placeholder="ابحث..."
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
              <TableHead>الهاتف</TableHead>
              <TableHead>التخصص</TableHead>
              <TableHead>النوع</TableHead>
              <TableHead>المؤسسة</TableHead>
              <TableHead>إجراءات</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredMentors.map((mentor) => (
              <TableRow key={mentor.id} className="hover:bg-gray-50">
                <TableCell>{mentor.firstName} {mentor.lastName}</TableCell>
                <TableCell>{mentor.email}</TableCell>
                <TableCell>{mentor.phone || "-"}</TableCell>
                <TableCell>{mentor.specialization}</TableCell>
                <TableCell>{mentor.type}</TableCell>
                <TableCell>{mentor.organization || "-"}</TableCell>
                <TableCell>
                  <div className="flex space-x-2 space-x-reverse">
                    <Button variant="outline" size="sm" onClick={() => openEditModal(mentor)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="destructive" size="sm" onClick={() => handleDelete(mentor.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {filteredMentors.length === 0 && (
          <p className="text-center py-4 text-gray-500">لا يوجد مدربون أو ممونون حالياً مطابقون لبحثك.</p>
        )}
      </div>
    </motion.div>
  );
};

export default Mentors;
