import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/app/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/app/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/app/components/ui/select';
import { Badge } from '@/app/components/ui/badge';
import { Progress } from '@/app/components/ui/progress';
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Upload, 
  Download,
  Users,
  UserCheck,
  Filter
} from 'lucide-react';
import { toast } from 'sonner';

interface Student {
  id: string;
  name: string;
  rollNumber: string;
  class: string;
  section: string;
  attendance: number;
  photo: string;
  imagesUploaded: number;
}

const mockStudents: Student[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    rollNumber: 'CS-2024-001',
    class: '10',
    section: 'A',
    attendance: 94.5,
    photo: '👩‍🎓',
    imagesUploaded: 25,
  },
  {
    id: '2',
    name: 'Michael Chen',
    rollNumber: 'CS-2024-002',
    class: '10',
    section: 'A',
    attendance: 89.2,
    photo: '👨‍🎓',
    imagesUploaded: 30,
  },
  {
    id: '3',
    name: 'Emily Davis',
    rollNumber: 'CS-2024-003',
    class: '11',
    section: 'B',
    attendance: 96.8,
    photo: '👩‍🎓',
    imagesUploaded: 28,
  },
  {
    id: '4',
    name: 'James Wilson',
    rollNumber: 'CS-2024-004',
    class: '10',
    section: 'A',
    attendance: 78.5,
    photo: '👨‍🎓',
    imagesUploaded: 22,
  },
  {
    id: '5',
    name: 'Olivia Brown',
    rollNumber: 'CS-2024-005',
    class: '12',
    section: 'C',
    attendance: 92.1,
    photo: '👩‍🎓',
    imagesUploaded: 27,
  },
  {
    id: '6',
    name: 'William Taylor',
    rollNumber: 'CS-2024-006',
    class: '11',
    section: 'B',
    attendance: 85.7,
    photo: '👨‍🎓',
    imagesUploaded: 24,
  },
];

export default function Students() {
  const [students, setStudents] = useState<Student[]>(mockStudents);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [newStudent, setNewStudent] = useState({
    name: '',
    rollNumber: '',
    class: '',
    section: '',
  });

  const filteredStudents = students.filter((student) => {
    const matchesSearch = 
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.rollNumber.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesClass = selectedClass === 'all' || student.class === selectedClass;
    return matchesSearch && matchesClass;
  });

  const handleAddStudent = () => {
    if (!newStudent.name || !newStudent.rollNumber || !newStudent.class || !newStudent.section) {
      toast.error('Please fill in all fields');
      return;
    }

    const student: Student = {
      id: Date.now().toString(),
      name: newStudent.name,
      rollNumber: newStudent.rollNumber,
      class: newStudent.class,
      section: newStudent.section,
      attendance: 0,
      photo: '👤',
      imagesUploaded: 0,
    };

    setStudents([...students, student]);
    setIsAddModalOpen(false);
    setNewStudent({ name: '', rollNumber: '', class: '', section: '' });
    toast.success('Student added successfully');
  };

  const handleDeleteStudent = (id: string) => {
    setStudents(students.filter((s) => s.id !== id));
    toast.success('Student deleted successfully');
  };

  const getAttendanceBadge = (attendance: number) => {
    if (attendance >= 90) return { variant: 'default' as const, color: 'bg-green-500' };
    if (attendance >= 75) return { variant: 'secondary' as const, color: 'bg-yellow-500' };
    return { variant: 'destructive' as const, color: 'bg-red-500' };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Students Management</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Manage student records and face recognition datasets
          </p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Student
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Total Students</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{students.length}</p>
              </div>
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Active Students</p>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">{students.filter(s => s.attendance > 75).length}</p>
              </div>
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                <UserCheck className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Avg. Attendance</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                  {(students.reduce((acc, s) => acc + s.attendance, 0) / students.length).toFixed(1)}%
                </p>
              </div>
              <div className="w-10 h-10 bg-teal-100 dark:bg-teal-900/30 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-teal-600 dark:text-teal-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Dataset Ready</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                  {students.filter(s => s.imagesUploaded >= 20).length}
                </p>
              </div>
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                <Upload className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                type="text"
                placeholder="Search by name or roll number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger className="w-40">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Classes</SelectItem>
                  <SelectItem value="10">Class 10</SelectItem>
                  <SelectItem value="11">Class 11</SelectItem>
                  <SelectItem value="12">Class 12</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Students Table */}
      <Card>
        <CardHeader>
          <CardTitle>Student Records</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Roll Number</TableHead>
                  <TableHead>Class / Section</TableHead>
                  <TableHead>Attendance</TableHead>
                  <TableHead>Dataset Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center text-xl">
                          {student.photo}
                        </div>
                        <div>
                          <p className="font-medium text-slate-900 dark:text-white">{student.name}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-slate-600 dark:text-slate-400">
                      {student.rollNumber}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        Class {student.class}-{student.section}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium text-slate-900 dark:text-white">
                            {student.attendance}%
                          </span>
                          <Badge {...getAttendanceBadge(student.attendance)} className="text-xs">
                            {student.attendance >= 90 ? 'Excellent' : student.attendance >= 75 ? 'Good' : 'Low'}
                          </Badge>
                        </div>
                        <Progress value={student.attendance} className="h-1" />
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-600 dark:text-slate-400">
                            {student.imagesUploaded} images
                          </span>
                        </div>
                        <Progress 
                          value={(student.imagesUploaded / 30) * 100} 
                          className="h-1"
                        />
                        {student.imagesUploaded < 20 && (
                          <p className="text-xs text-red-600 dark:text-red-400">
                            Need {20 - student.imagesUploaded} more
                          </p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setSelectedStudent(student);
                            setIsUploadModalOpen(true);
                          }}
                        >
                          <Upload className="w-3 h-3 mr-1" />
                          Upload
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => toast.info('Edit feature coming soon')}
                        >
                          <Edit className="w-3 h-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleDeleteStudent(student.id)}
                        >
                          <Trash2 className="w-3 h-3 text-red-600 dark:text-red-400" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Add Student Modal */}
      <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Student</DialogTitle>
            <DialogDescription>
              Enter student details to add them to the system
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={newStudent.name}
                onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                placeholder="Enter student name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="rollNumber">Roll Number</Label>
              <Input
                id="rollNumber"
                value={newStudent.rollNumber}
                onChange={(e) => setNewStudent({ ...newStudent, rollNumber: e.target.value })}
                placeholder="e.g., CS-2024-007"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="class">Class</Label>
                <Select value={newStudent.class} onValueChange={(value) => setNewStudent({ ...newStudent, class: value })}>
                  <SelectTrigger id="class">
                    <SelectValue placeholder="Select class" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10">Class 10</SelectItem>
                    <SelectItem value="11">Class 11</SelectItem>
                    <SelectItem value="12">Class 12</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="section">Section</Label>
                <Select value={newStudent.section} onValueChange={(value) => setNewStudent({ ...newStudent, section: value })}>
                  <SelectTrigger id="section">
                    <SelectValue placeholder="Select section" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="A">Section A</SelectItem>
                    <SelectItem value="B">Section B</SelectItem>
                    <SelectItem value="C">Section C</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddStudent}>
              Add Student
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Upload Dataset Modal */}
      <Dialog open={isUploadModalOpen} onOpenChange={setIsUploadModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Upload Face Dataset</DialogTitle>
            <DialogDescription>
              Upload images of {selectedStudent?.name} for face recognition training
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-8 text-center">
              <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                Drag and drop images here, or click to browse
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-500 mb-4">
                Recommended: 20-30 images from different angles
              </p>
              <Button variant="outline">
                Browse Files
              </Button>
            </div>
            <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <p className="text-sm text-blue-900 dark:text-blue-100 font-medium mb-2">
                Dataset Guidelines:
              </p>
              <ul className="text-xs text-blue-800 dark:text-blue-200 space-y-1">
                <li>• Upload at least 20 images for accurate recognition</li>
                <li>• Include various angles, expressions, and lighting conditions</li>
                <li>• Use clear, high-quality images (minimum 640x480)</li>
                <li>• Avoid group photos - one person per image</li>
              </ul>
            </div>
            <div>
              <Label>Current Dataset: {selectedStudent?.imagesUploaded || 0} images</Label>
              <Progress value={(selectedStudent?.imagesUploaded || 0) / 30 * 100} className="mt-2" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsUploadModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => {
              toast.success('Images uploaded successfully');
              setIsUploadModalOpen(false);
            }}>
              Upload Images
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
