import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/app/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/app/components/ui/table';
import { Badge } from '@/app/components/ui/badge';
import { 
  Download, 
  FileText, 
  Calendar,
  Filter,
  TrendingUp,
  TrendingDown,
  Minus,
  Users,
  CheckCircle
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { toast } from 'sonner';

const dailyAttendance = [
  { date: '1 Jan', present: 1120, absent: 127, percentage: 89.8 },
  { date: '2 Jan', present: 1095, absent: 152, percentage: 87.8 },
  { date: '3 Jan', present: 1134, absent: 113, percentage: 90.9 },
  { date: '4 Jan', present: 1089, absent: 158, percentage: 87.3 },
  { date: '5 Jan', present: 1156, absent: 91, percentage: 92.7 },
  { date: '6 Jan', present: 845, absent: 402, percentage: 67.8 },
  { date: '7 Jan', present: 1098, absent: 149, percentage: 88.1 },
];

const weeklyTrend = [
  { week: 'Week 1', rate: 88.5 },
  { week: 'Week 2', rate: 89.2 },
  { week: 'Week 3', rate: 87.8 },
  { week: 'Week 4', rate: 90.1 },
  { week: 'Week 5', rate: 91.5 },
];

const classWiseData = [
  { class: 'Class 10-A', total: 42, present: 39, absent: 3, rate: 92.9 },
  { class: 'Class 10-B', total: 38, present: 34, absent: 4, rate: 89.5 },
  { class: 'Class 11-A', total: 45, present: 41, absent: 4, rate: 91.1 },
  { class: 'Class 11-B', total: 40, present: 35, absent: 5, rate: 87.5 },
  { class: 'Class 12-A', total: 35, present: 33, absent: 2, rate: 94.3 },
  { class: 'Class 12-B', total: 33, present: 30, absent: 3, rate: 90.9 },
];

const studentReports = [
  { name: 'Sarah Johnson', rollNo: 'CS-2024-001', class: '10-A', present: 87, absent: 5, rate: 94.6, trend: 'up' },
  { name: 'Michael Chen', rollNo: 'CS-2024-002', class: '10-A', present: 82, absent: 10, rate: 89.1, trend: 'up' },
  { name: 'Emily Davis', rollNo: 'CS-2024-003', class: '11-B', present: 89, absent: 3, rate: 96.7, trend: 'up' },
  { name: 'James Wilson', rollNo: 'CS-2024-004', class: '10-A', present: 72, absent: 20, rate: 78.3, trend: 'down' },
  { name: 'Olivia Brown', rollNo: 'CS-2024-005', class: '12-C', present: 85, absent: 7, rate: 92.4, trend: 'neutral' },
];

export default function Reports() {
  const [dateFrom, setDateFrom] = useState('2025-01-01');
  const [dateTo, setDateTo] = useState('2025-01-19');
  const [selectedClass, setSelectedClass] = useState('all');
  const [reportType, setReportType] = useState('daily');

  const exportReport = (format: 'csv' | 'pdf') => {
    toast.success(`Exporting report as ${format.toUpperCase()}...`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Attendance Reports</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Generate and export attendance reports with analytics
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => exportReport('csv')}>
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
          <Button onClick={() => exportReport('pdf')}>
            <FileText className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="dateFrom">From Date</Label>
              <Input
                id="dateFrom"
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dateTo">To Date</Label>
              <Input
                id="dateTo"
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="class">Class</Label>
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger id="class">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Classes</SelectItem>
                  <SelectItem value="10">Class 10</SelectItem>
                  <SelectItem value="11">Class 11</SelectItem>
                  <SelectItem value="12">Class 12</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="reportType">Report Type</Label>
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger id="reportType">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-slate-600 dark:text-slate-400">Total Students</p>
              <Users className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            </div>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">1,247</p>
            <p className="text-xs text-green-600 dark:text-green-400 mt-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              +12 this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-slate-600 dark:text-slate-400">Avg. Attendance</p>
              <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
            </div>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">89.8%</p>
            <p className="text-xs text-green-600 dark:text-green-400 mt-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              +2.3% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-slate-600 dark:text-slate-400">Total Days</p>
              <Calendar className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            </div>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">92</p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 flex items-center gap-1">
              <Minus className="w-3 h-3" />
              Working days
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-slate-600 dark:text-slate-400">Best Class</p>
              <TrendingUp className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            </div>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">12-A</p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              94.3% attendance
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Attendance Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Daily Attendance Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={dailyAttendance}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
                <XAxis dataKey="date" className="text-slate-600 dark:text-slate-400" />
                <YAxis className="text-slate-600 dark:text-slate-400" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--background))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                />
                <Area type="monotone" dataKey="percentage" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Weekly Attendance Rate */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Attendance Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weeklyTrend}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
                <XAxis dataKey="week" className="text-slate-600 dark:text-slate-400" />
                <YAxis className="text-slate-600 dark:text-slate-400" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--background))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                />
                <Line type="monotone" dataKey="rate" stroke="#14b8a6" strokeWidth={3} dot={{ fill: '#14b8a6', r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Class-wise Attendance */}
      <Card>
        <CardHeader>
          <CardTitle>Class-wise Attendance</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={classWiseData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
              <XAxis dataKey="class" className="text-slate-600 dark:text-slate-400" />
              <YAxis className="text-slate-600 dark:text-slate-400" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--background))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="present" fill="#22c55e" radius={[8, 8, 0, 0]} />
              <Bar dataKey="absent" fill="#ef4444" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Detailed Reports Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Student-wise Report</CardTitle>
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student Name</TableHead>
                  <TableHead>Roll Number</TableHead>
                  <TableHead>Class</TableHead>
                  <TableHead>Present</TableHead>
                  <TableHead>Absent</TableHead>
                  <TableHead>Attendance Rate</TableHead>
                  <TableHead>Trend</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {studentReports.map((student, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium text-slate-900 dark:text-white">
                      {student.name}
                    </TableCell>
                    <TableCell className="text-slate-600 dark:text-slate-400">
                      {student.rollNo}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{student.class}</Badge>
                    </TableCell>
                    <TableCell className="text-green-600 dark:text-green-400">
                      {student.present}
                    </TableCell>
                    <TableCell className="text-red-600 dark:text-red-400">
                      {student.absent}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className={`font-medium ${
                          student.rate >= 90 
                            ? 'text-green-600 dark:text-green-400' 
                            : student.rate >= 75 
                            ? 'text-yellow-600 dark:text-yellow-400'
                            : 'text-red-600 dark:text-red-400'
                        }`}>
                          {student.rate}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {student.trend === 'up' && (
                        <TrendingUp className="w-4 h-4 text-green-600 dark:text-green-400" />
                      )}
                      {student.trend === 'down' && (
                        <TrendingDown className="w-4 h-4 text-red-600 dark:text-red-400" />
                      )}
                      {student.trend === 'neutral' && (
                        <Minus className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Class Performance Table */}
      <Card>
        <CardHeader>
          <CardTitle>Class Performance Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Class</TableHead>
                  <TableHead>Total Students</TableHead>
                  <TableHead>Present</TableHead>
                  <TableHead>Absent</TableHead>
                  <TableHead>Attendance Rate</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {classWiseData.map((classData, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium text-slate-900 dark:text-white">
                      {classData.class}
                    </TableCell>
                    <TableCell className="text-slate-600 dark:text-slate-400">
                      {classData.total}
                    </TableCell>
                    <TableCell className="text-green-600 dark:text-green-400">
                      {classData.present}
                    </TableCell>
                    <TableCell className="text-red-600 dark:text-red-400">
                      {classData.absent}
                    </TableCell>
                    <TableCell>
                      <span className={`font-medium ${
                        classData.rate >= 90 
                          ? 'text-green-600 dark:text-green-400' 
                          : classData.rate >= 75 
                          ? 'text-yellow-600 dark:text-yellow-400'
                          : 'text-red-600 dark:text-red-400'
                      }`}>
                        {classData.rate}%
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={classData.rate >= 90 ? 'default' : classData.rate >= 75 ? 'secondary' : 'destructive'}
                        className={classData.rate >= 90 ? 'bg-green-500' : ''}
                      >
                        {classData.rate >= 90 ? 'Excellent' : classData.rate >= 75 ? 'Good' : 'Needs Improvement'}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
