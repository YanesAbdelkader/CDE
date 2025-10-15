
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Home, 
  Users, 
  BookOpen, 
  Briefcase, 
  Menu, 
  X, 
  LogOut,
  ClipboardList,
  FileText
} from "lucide-react";
import { cn } from "@/lib/utils";

const sidebarItems = [
  { icon: Home, label: "الرئيسية", path: "/" },
  { icon: Users, label: "الطلبة", path: "/students" },
  { icon: BookOpen, label: "الدورات التدريبية", path: "/trainings" },
  { icon: Briefcase, label: "المدربون والممونون", path: "/mentors" },
  { icon: ClipboardList, label: "الحضور والغيابات", path: "/attendance" },
  { icon: FileText, label: "المشاريع", path: "/projects" },
];

const Layout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b z-10">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-full hover:bg-gray-100 lg:hidden"
            >
              <Menu size={24} />
            </button>
            <h1 className="text-xl font-bold text-primary">حاضنة الأعمال</h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
              <LogOut size={18} />
              <span className="hidden sm:inline">تسجيل الخروج</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar for mobile */}
        {isSidebarOpen && (
          <div className="fixed inset-0 bg-black/50 z-20 lg:hidden" onClick={toggleSidebar} />
        )}

        <motion.aside
          className={cn(
            "fixed top-0 right-0 z-30 h-full w-64 bg-white shadow-lg border-l lg:static lg:translate-x-0",
            isSidebarOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"
          )}
          initial={false}
          animate={{ x: isSidebarOpen ? 0 : "100%" }}
          transition={{ duration: 0.2 }}
        >
          <div className="p-4 flex justify-between items-center border-b lg:hidden">
            <h2 className="font-bold text-lg">القائمة</h2>
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-full hover:bg-gray-100"
            >
              <X size={20} />
            </button>
          </div>
          <nav className="p-4">
            <ul className="space-y-2">
              {sidebarItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                      location.pathname === item.path
                        ? "bg-primary text-white"
                        : "text-gray-600 hover:bg-gray-100"
                    )}
                    onClick={() => setIsSidebarOpen(false)}
                  >
                    <item.icon size={20} />
                    <span>{item.label}</span>
                    {location.pathname === item.path && (
                      <motion.div
                        layoutId="sidebar-indicator"
                        className="absolute right-0 w-1 h-8 bg-white rounded-full"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.2 }}
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </motion.aside>

        {/* Main content */}
        <main className="flex-1 p-4 lg:p-6">
          <div className="container mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
