import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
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
import { 
  BookOpen, 
  Plus, 
  Users, 
  User,
  Clock,
  Calendar,
  Edit,
  Trash2
} from 'lucide-react';
import { toast } from 'sonner';

interface ClassInfo {
  id: string;
  name: string;
  section: string;
  totalStudents: number;
  subjects: string[];
  faculty: string;
  schedule: string;
}

const mockClasses: ClassInfo[] = [
  {
    id: '1',
    name: 'Class 10',
    section: 'A',
    totalStudents: 42,
    subjects: ['Mathematics', 'Physics', 'Chemistry', 'English', 'Computer Science'],
    faculty: 'Dr. Sarah Johnson',
    schedule: 'Mon-Fri, 9:00 AM - 3:00 PM',
  },
  {
    id: '2',
    name: 'Class 10',
    section: 'B',
    totalStudents: 38,
    subjects: ['Mathematics', 'Physics', 'Chemistry', 'English', 'Biology'],
    faculty: 'Prof. Michael Chen',
    schedule: 'Mon-Fri, 9:00 AM - 3:00 PM',
  },
  {
    id: '3',
    name: 'Class 11',
    section: 'A',
    totalStudents: 45,
    subjects: ['Mathematics', 'Physics', 'Chemistry', 'English', 'Computer Science'],
    faculty: 'Dr. Emily Davis',
    schedule: 'Mon-Fri, 9:00 AM - 3:00 PM',
  },
  {
    id: '4',
    name: 'Class 11',
    section: 'B',
    totalStudents: 40,
    subjects: ['Mathematics', 'Physics', 'Chemistry', 'English', 'Biology'],
    faculty: 'Prof. James Wilson',
    schedule: 'Mon-Fri, 9:00 AM - 3:00 PM',
  },
  {
    id: '5',
    name: 'Class 12',
    section: 'A',
    totalStudents: 35,
    subjects: ['Mathematics', 'Physics', 'Chemistry', 'English', 'Computer Science'],
    faculty: 'Dr. Olivia Brown',
    schedule: 'Mon-Fri, 9:00 AM - 3:00 PM',
  },
  {
    id: '6',
    name: 'Class 12',
    section: 'B',
    totalStudents: 33,
    subjects: ['Mathematics', 'Physics', 'Chemistry', 'English', 'Biology'],
    faculty: 'Prof. William Taylor',
    schedule: 'Mon-Fri, 9:00 AM - 3:00 PM',
  },
];

export default function Classes() {
  const [classes, setClasses] = useState<ClassInfo[]>(mockClasses);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isSubjectModalOpen, setIsSubjectModalOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState<ClassInfo | null>(null);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Classes & Subjects</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Manage classes, subjects, and faculty assignments
          </p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Class
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Total Classes</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{classes.length}</p>
              </div>
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Total Students</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                  {classes.reduce((acc, c) => acc + c.totalStudents, 0)}
                </p>
              </div>
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Active Faculty</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                  {new Set(classes.map(c => c.faculty)).size}
                </p>
              </div>
              <div className="w-10 h-10 bg-teal-100 dark:bg-teal-900/30 rounded-lg flex items-center justify-center">
                <User className="w-5 h-5 text-teal-600 dark:text-teal-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Avg. Class Size</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                  {Math.round(classes.reduce((acc, c) => acc + c.totalStudents, 0) / classes.length)}
                </p>
              </div>
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Classes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classes.map((classInfo) => (
          <Card key={classInfo.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-xl">
                    {classInfo.name} - {classInfo.section}
                  </CardTitle>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    {classInfo.totalStudents} students
                  </p>
                </div>
                <Badge variant="outline" className="bg-blue-50 dark:bg-blue-950/30">
                  Active
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Faculty */}
              <div className="flex items-start gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">Class Teacher</p>
                  <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                    {classInfo.faculty}
                  </p>
                </div>
              </div>

              {/* Schedule */}
              <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                <Clock className="w-4 h-4" />
                <span>{classInfo.schedule}</span>
              </div>

              {/* Subjects */}
              <div>
                <p className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-2">Subjects</p>
                <div className="flex flex-wrap gap-2">
                  {classInfo.subjects.slice(0, 3).map((subject, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {subject}
                    </Badge>
                  ))}
                  {classInfo.subjects.length > 3 && (
                    <Badge variant="secondary" className="text-xs">
                      +{classInfo.subjects.length - 3} more
                    </Badge>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1"
                  onClick={() => {
                    setSelectedClass(classInfo);
                    setIsSubjectModalOpen(true);
                  }}
                >
                  <BookOpen className="w-3 h-3 mr-1" />
                  Subjects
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
                  onClick={() => toast.success('Class deleted')}
                >
                  <Trash2 className="w-3 h-3 text-red-600 dark:text-red-400" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Subject Details Modal */}
      <Dialog open={isSubjectModalOpen} onOpenChange={setIsSubjectModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {selectedClass?.name} - {selectedClass?.section} Subjects
            </DialogTitle>
            <DialogDescription>
              Manage subjects and faculty assignments for this class
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-4 max-h-96 overflow-y-auto">
            {selectedClass?.subjects.map((subject, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">{subject}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Faculty: {selectedClass.faculty}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="ghost">
                    <Edit className="w-3 h-3" />
                  </Button>
                  <Button size="sm" variant="ghost">
                    <Trash2 className="w-3 h-3 text-red-600 dark:text-red-400" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsSubjectModalOpen(false)}>
              Close
            </Button>
            <Button onClick={() => toast.success('Subject added')}>
              <Plus className="w-4 h-4 mr-2" />
              Add Subject
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Class Modal */}
      <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Class</DialogTitle>
            <DialogDescription>
              Create a new class with section and faculty assignment
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="className">Class</Label>
                <Select>
                  <SelectTrigger id="className">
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
                <Select>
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
            <div className="space-y-2">
              <Label htmlFor="faculty">Class Teacher</Label>
              <Select>
                <SelectTrigger id="faculty">
                  <SelectValue placeholder="Assign faculty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Dr. Sarah Johnson</SelectItem>
                  <SelectItem value="2">Prof. Michael Chen</SelectItem>
                  <SelectItem value="3">Dr. Emily Davis</SelectItem>
                  <SelectItem value="4">Prof. James Wilson</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="schedule">Schedule</Label>
              <Input
                id="schedule"
                placeholder="e.g., Mon-Fri, 9:00 AM - 3:00 PM"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => {
              toast.success('Class created successfully');
              setIsAddModalOpen(false);
            }}>
              Create Class
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
