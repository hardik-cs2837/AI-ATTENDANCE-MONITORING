import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { 
  Video, 
  VideoOff, 
  UserCheck, 
  Users, 
  AlertCircle, 
  CheckCircle, 
  Camera,
  Activity,
  Clock,
  Zap
} from 'lucide-react';
import { Progress } from '@/app/components/ui/progress';

interface DetectedFace {
  id: string;
  name: string;
  rollNumber: string;
  confidence: number;
  status: 'present' | 'unknown';
  timestamp: string;
  photo: string;
}

const mockDetectedFaces: DetectedFace[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    rollNumber: 'CS-2024-001',
    confidence: 98.5,
    status: 'present',
    timestamp: '09:15:23',
    photo: '👩‍🎓',
  },
  {
    id: '2',
    name: 'Michael Chen',
    rollNumber: 'CS-2024-002',
    confidence: 97.2,
    status: 'present',
    timestamp: '09:15:45',
    photo: '👨‍🎓',
  },
  {
    id: '3',
    name: 'Emily Davis',
    rollNumber: 'CS-2024-003',
    confidence: 99.1,
    status: 'present',
    timestamp: '09:16:12',
    photo: '👩‍🎓',
  },
  {
    id: '4',
    name: 'Unknown Student',
    rollNumber: 'N/A',
    confidence: 45.3,
    status: 'unknown',
    timestamp: '09:16:34',
    photo: '❓',
  },
];

export default function LiveAttendance() {
  const [isStreaming, setIsStreaming] = useState(true);
  const [detectedFaces, setDetectedFaces] = useState<DetectedFace[]>(mockDetectedFaces);
  const [processingStatus, setProcessingStatus] = useState<'idle' | 'detecting' | 'processing' | 'marked'>('detecting');
  const [stats, setStats] = useState({
    totalDetected: 24,
    present: 23,
    unknown: 1,
    accuracy: 98.5,
  });

  useEffect(() => {
    // Simulate real-time detection
    if (isStreaming) {
      const interval = setInterval(() => {
        setProcessingStatus((prev) => {
          const statuses: typeof processingStatus[] = ['detecting', 'processing', 'marked'];
          const currentIndex = statuses.indexOf(prev);
          return statuses[(currentIndex + 1) % statuses.length];
        });
      }, 2000);

      return () => clearInterval(interval);
    }
  }, [isStreaming]);

  const toggleStream = () => {
    setIsStreaming(!isStreaming);
    if (!isStreaming) {
      setProcessingStatus('detecting');
    } else {
      setProcessingStatus('idle');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Live Attendance Monitoring</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Real-time facial recognition for automated attendance
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant={isStreaming ? 'default' : 'secondary'} className="px-3 py-1">
            <span className={`w-2 h-2 rounded-full mr-2 ${isStreaming ? 'bg-green-400 animate-pulse' : 'bg-slate-400'}`}></span>
            {isStreaming ? 'Live' : 'Stopped'}
          </Badge>
          <Button onClick={toggleStream} variant={isStreaming ? 'destructive' : 'default'}>
            {isStreaming ? (
              <>
                <VideoOff className="w-4 h-4 mr-2" />
                Stop Stream
              </>
            ) : (
              <>
                <Video className="w-4 h-4 mr-2" />
                Start Stream
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Total Detected</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.totalDetected}</p>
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
                <p className="text-sm text-slate-600 dark:text-slate-400">Present</p>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.present}</p>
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
                <p className="text-sm text-slate-600 dark:text-slate-400">Unknown</p>
                <p className="text-2xl font-bold text-red-600 dark:text-red-400">{stats.unknown}</p>
              </div>
              <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Accuracy</p>
                <p className="text-2xl font-bold text-teal-600 dark:text-teal-400">{stats.accuracy}%</p>
              </div>
              <div className="w-10 h-10 bg-teal-100 dark:bg-teal-900/30 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-teal-600 dark:text-teal-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Camera Feed */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Camera className="w-5 h-5" />
                Camera Feed
              </CardTitle>
              <Badge variant="outline">Class 10-A • Room 204</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="relative aspect-video bg-slate-900 dark:bg-slate-950 rounded-lg overflow-hidden">
              {isStreaming ? (
                <>
                  {/* Simulated Camera Feed */}
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                    <div className="text-center">
                      <div className="relative inline-block mb-4">
                        <div className="w-32 h-32 bg-blue-500/20 rounded-full animate-pulse"></div>
                        <Camera className="absolute inset-0 m-auto w-16 h-16 text-blue-400" />
                      </div>
                      <p className="text-white text-lg font-medium">OpenCV Camera Stream Active</p>
                      <p className="text-slate-400 text-sm mt-2">Face detection in progress...</p>
                    </div>
                  </div>

                  {/* Detection Overlays */}
                  <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
                    <div className="bg-black/60 backdrop-blur-sm rounded-lg px-3 py-2 text-white text-sm">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                        Recording: 09:15:34
                      </div>
                    </div>
                    <div className="bg-black/60 backdrop-blur-sm rounded-lg px-3 py-2 text-white text-sm">
                      FPS: 30 • Resolution: 1920x1080
                    </div>
                  </div>

                  {/* Face Detection Boxes (Simulated) */}
                  <div className="absolute top-1/4 left-1/4 w-32 h-32 border-2 border-green-400 rounded-lg animate-pulse">
                    <div className="absolute -top-6 left-0 bg-green-400 text-black text-xs px-2 py-1 rounded">
                      Sarah J. (98%)
                    </div>
                  </div>
                  <div className="absolute top-1/3 right-1/4 w-28 h-28 border-2 border-blue-400 rounded-lg animate-pulse">
                    <div className="absolute -top-6 left-0 bg-blue-400 text-black text-xs px-2 py-1 rounded">
                      Michael C. (97%)
                    </div>
                  </div>
                </>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <VideoOff className="w-16 h-16 text-slate-600 dark:text-slate-400 mx-auto mb-4" />
                    <p className="text-slate-600 dark:text-slate-400 text-lg">Camera stream stopped</p>
                    <p className="text-slate-500 dark:text-slate-500 text-sm mt-2">Click "Start Stream" to begin</p>
                  </div>
                </div>
              )}
            </div>

            {/* Processing Status */}
            <div className="mt-4 grid grid-cols-3 gap-3">
              <div className={`p-3 rounded-lg border-2 transition-all ${
                processingStatus === 'detecting' 
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/30' 
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800'
              }`}>
                <div className="flex items-center gap-2">
                  <Camera className={`w-4 h-4 ${processingStatus === 'detecting' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`} />
                  <span className="text-sm font-medium">Face Detected</span>
                </div>
              </div>
              <div className={`p-3 rounded-lg border-2 transition-all ${
                processingStatus === 'processing' 
                  ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/30' 
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800'
              }`}>
                <div className="flex items-center gap-2">
                  <Zap className={`w-4 h-4 ${processingStatus === 'processing' ? 'text-teal-600 dark:text-teal-400' : 'text-slate-400'}`} />
                  <span className="text-sm font-medium">Processing</span>
                </div>
              </div>
              <div className={`p-3 rounded-lg border-2 transition-all ${
                processingStatus === 'marked' 
                  ? 'border-green-500 bg-green-50 dark:bg-green-950/30' 
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800'
              }`}>
                <div className="flex items-center gap-2">
                  <CheckCircle className={`w-4 h-4 ${processingStatus === 'marked' ? 'text-green-600 dark:text-green-400' : 'text-slate-400'}`} />
                  <span className="text-sm font-medium">Marked</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Detected Faces */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Detected Faces</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {detectedFaces.map((face) => (
                <div
                  key={face.id}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    face.status === 'present'
                      ? 'border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-950/20'
                      : 'border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/20'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                      {face.photo}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <p className="font-medium text-slate-900 dark:text-white truncate">
                          {face.name}
                        </p>
                        {face.status === 'present' ? (
                          <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 flex-shrink-0" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mb-2">
                        {face.rollNumber}
                      </p>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-600 dark:text-slate-400">Confidence</span>
                          <span className={`font-medium ${
                            face.confidence > 90 
                              ? 'text-green-600 dark:text-green-400' 
                              : face.confidence > 70
                              ? 'text-yellow-600 dark:text-yellow-400'
                              : 'text-red-600 dark:text-red-400'
                          }`}>
                            {face.confidence}%
                          </span>
                        </div>
                        <Progress value={face.confidence} className="h-1" />
                        <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-500 mt-1">
                          <Clock className="w-3 h-3" />
                          {face.timestamp}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Session Info */}
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-xs text-slate-600 dark:text-slate-400">Session Start</p>
                <p className="text-sm font-medium text-slate-900 dark:text-white">09:00 AM</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-teal-100 dark:bg-teal-900/30 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-teal-600 dark:text-teal-400" />
              </div>
              <div>
                <p className="text-xs text-slate-600 dark:text-slate-400">Duration</p>
                <p className="text-sm font-medium text-slate-900 dark:text-white">16 minutes</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <p className="text-xs text-slate-600 dark:text-slate-400">Avg. Processing</p>
                <p className="text-sm font-medium text-slate-900 dark:text-white">0.8s</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-xs text-slate-600 dark:text-slate-400">Success Rate</p>
                <p className="text-sm font-medium text-slate-900 dark:text-white">95.8%</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
