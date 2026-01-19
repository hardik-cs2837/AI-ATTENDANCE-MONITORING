import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Label } from '@/app/components/ui/label';
import { Slider } from '@/app/components/ui/slider';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/app/components/ui/select';
import { Switch } from '@/app/components/ui/switch';
import { Badge } from '@/app/components/ui/badge';
import { Progress } from '@/app/components/ui/progress';
import { 
  Settings as SettingsIcon,
  Camera,
  Brain,
  Database,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  Activity,
  Zap,
  Shield,
  Clock
} from 'lucide-react';
import { toast } from 'sonner';

export default function Settings() {
  const [sensitivity, setSensitivity] = useState([85]);
  const [selectedCamera, setSelectedCamera] = useState('camera1');
  const [autoRetrain, setAutoRetrain] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [isRetraining, setIsRetraining] = useState(false);

  const handleRetrain = () => {
    setIsRetraining(true);
    toast.info('Model retraining started...');
    
    setTimeout(() => {
      setIsRetraining(false);
      toast.success('Model retrained successfully!');
    }, 3000);
  };

  const handleSyncDatabase = () => {
    toast.success('Database synchronized successfully');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Settings</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Configure face recognition, camera, and system settings
        </p>
      </div>

      {/* System Status */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-slate-600 dark:text-slate-400">System Status</p>
              <Activity className="w-4 h-4 text-green-600 dark:text-green-400" />
            </div>
            <p className="text-lg font-bold text-green-600 dark:text-green-400">Online</p>
            <Badge variant="outline" className="mt-2 bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-300">
              All systems operational
            </Badge>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-slate-600 dark:text-slate-400">Model Accuracy</p>
              <Brain className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            </div>
            <p className="text-lg font-bold text-slate-900 dark:text-white">99.5%</p>
            <Progress value={99.5} className="mt-2 h-2" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-slate-600 dark:text-slate-400">Database Status</p>
              <Database className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            </div>
            <p className="text-lg font-bold text-slate-900 dark:text-white">Synced</p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">
              Last sync: 2 mins ago
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-slate-600 dark:text-slate-400">Camera Feed</p>
              <Camera className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            </div>
            <p className="text-lg font-bold text-slate-900 dark:text-white">Active</p>
            <Badge variant="outline" className="mt-2 bg-purple-50 dark:bg-purple-950/30">
              30 FPS • 1080p
            </Badge>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Face Recognition Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <CardTitle>Face Recognition Settings</CardTitle>
            </div>
            <CardDescription>
              Configure facial recognition model parameters
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Sensitivity Slider */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Recognition Sensitivity</Label>
                <span className="text-sm font-medium text-slate-900 dark:text-white">
                  {sensitivity[0]}%
                </span>
              </div>
              <Slider
                value={sensitivity}
                onValueChange={setSensitivity}
                min={50}
                max={100}
                step={1}
                className="w-full"
              />
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Higher sensitivity increases accuracy but may slow down recognition
              </p>
            </div>

            {/* Confidence Threshold */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Confidence Threshold</Label>
                <span className="text-sm font-medium text-slate-900 dark:text-white">75%</span>
              </div>
              <Slider
                defaultValue={[75]}
                min={50}
                max={100}
                step={5}
                className="w-full"
              />
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Minimum confidence level to mark attendance
              </p>
            </div>

            {/* Auto Retrain */}
            <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
              <div className="space-y-1">
                <Label htmlFor="auto-retrain">Auto Retrain Model</Label>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Automatically retrain when new student data is added
                </p>
              </div>
              <Switch
                id="auto-retrain"
                checked={autoRetrain}
                onCheckedChange={setAutoRetrain}
              />
            </div>

            {/* Manual Retrain */}
            <div>
              <Label className="mb-2 block">Manual Model Retrain</Label>
              <Button 
                onClick={handleRetrain}
                disabled={isRetraining}
                className="w-full"
                variant="outline"
              >
                {isRetraining ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Retraining Model...
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Retrain Model Now
                  </>
                )}
              </Button>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">
                Last trained: Jan 15, 2025 at 10:30 AM
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Camera Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Camera className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              <CardTitle>Camera Settings</CardTitle>
            </div>
            <CardDescription>
              Configure camera input and video settings
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Camera Selection */}
            <div className="space-y-2">
              <Label htmlFor="camera">Select Camera</Label>
              <Select value={selectedCamera} onValueChange={setSelectedCamera}>
                <SelectTrigger id="camera">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="camera1">
                    <div className="flex items-center gap-2">
                      <Camera className="w-4 h-4" />
                      Main Camera (1080p)
                    </div>
                  </SelectItem>
                  <SelectItem value="camera2">
                    <div className="flex items-center gap-2">
                      <Camera className="w-4 h-4" />
                      Secondary Camera (720p)
                    </div>
                  </SelectItem>
                  <SelectItem value="camera3">
                    <div className="flex items-center gap-2">
                      <Camera className="w-4 h-4" />
                      USB Camera
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Resolution */}
            <div className="space-y-2">
              <Label htmlFor="resolution">Video Resolution</Label>
              <Select defaultValue="1080p">
                <SelectTrigger id="resolution">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="720p">720p (1280x720)</SelectItem>
                  <SelectItem value="1080p">1080p (1920x1080)</SelectItem>
                  <SelectItem value="4k">4K (3840x2160)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Frame Rate */}
            <div className="space-y-2">
              <Label htmlFor="fps">Frame Rate</Label>
              <Select defaultValue="30">
                <SelectTrigger id="fps">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15">15 FPS</SelectItem>
                  <SelectItem value="30">30 FPS</SelectItem>
                  <SelectItem value="60">60 FPS</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Camera Status */}
            <div className="p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
                <p className="text-sm font-medium text-green-900 dark:text-green-100">
                  Camera Connected
                </p>
              </div>
              <div className="text-xs text-green-800 dark:text-green-200 space-y-1">
                <p>• Status: Active</p>
                <p>• Resolution: 1920x1080</p>
                <p>• Frame Rate: 30 FPS</p>
                <p>• Latency: 12ms</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Database & System Settings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Database Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5 text-teal-600 dark:text-teal-400" />
              <CardTitle>Database Settings</CardTitle>
            </div>
            <CardDescription>
              Manage database connections and synchronization
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Database Status */}
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    Database Connection
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    PostgreSQL - localhost:5432
                  </p>
                </div>
                <Badge variant="outline" className="bg-green-50 dark:bg-green-950/30">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Connected
                </Badge>
              </div>

              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    Last Sync
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    Jan 19, 2025 at 9:15 AM
                  </p>
                </div>
                <Button size="sm" variant="outline" onClick={handleSyncDatabase}>
                  <RefreshCw className="w-3 h-3 mr-1" />
                  Sync Now
                </Button>
              </div>
            </div>

            {/* Auto Sync */}
            <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
              <div className="space-y-1">
                <Label htmlFor="auto-sync">Auto Sync</Label>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Automatically sync data every 5 minutes
                </p>
              </div>
              <Switch id="auto-sync" defaultChecked />
            </div>

            {/* Storage Info */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600 dark:text-slate-400">Storage Used</span>
                <span className="font-medium text-slate-900 dark:text-white">2.4 GB / 10 GB</span>
              </div>
              <Progress value={24} className="h-2" />
              <p className="text-xs text-slate-600 dark:text-slate-400">
                7.6 GB available
              </p>
            </div>
          </CardContent>
        </Card>

        {/* System Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <SettingsIcon className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              <CardTitle>System Settings</CardTitle>
            </div>
            <CardDescription>
              General system preferences and notifications
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Notifications */}
            <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
              <div className="space-y-1">
                <Label htmlFor="notifications">Enable Notifications</Label>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Get notified about attendance events
                </p>
              </div>
              <Switch
                id="notifications"
                checked={notifications}
                onCheckedChange={setNotifications}
              />
            </div>

            {/* Sound Alerts */}
            <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
              <div className="space-y-1">
                <Label htmlFor="sound">Sound Alerts</Label>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Play sound when face is detected
                </p>
              </div>
              <Switch id="sound" defaultChecked />
            </div>

            {/* Session Timeout */}
            <div className="space-y-2">
              <Label htmlFor="timeout">Session Timeout</Label>
              <Select defaultValue="30">
                <SelectTrigger id="timeout">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15">15 minutes</SelectItem>
                  <SelectItem value="30">30 minutes</SelectItem>
                  <SelectItem value="60">1 hour</SelectItem>
                  <SelectItem value="0">Never</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Performance Info */}
            <div className="p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
                  Performance Metrics
                </p>
              </div>
              <div className="text-xs text-blue-800 dark:text-blue-200 space-y-1">
                <div className="flex justify-between">
                  <span>CPU Usage:</span>
                  <span className="font-medium">23%</span>
                </div>
                <div className="flex justify-between">
                  <span>Memory Usage:</span>
                  <span className="font-medium">1.2 GB</span>
                </div>
                <div className="flex justify-between">
                  <span>Avg. Processing Time:</span>
                  <span className="font-medium">0.8s</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Model Information */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            <CardTitle>Model Information</CardTitle>
          </div>
          <CardDescription>
            Details about the current face recognition model
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <Label className="text-slate-600 dark:text-slate-400">Model Version</Label>
              <p className="text-lg font-medium text-slate-900 dark:text-white mt-1">v2.4.1</p>
            </div>
            <div>
              <Label className="text-slate-600 dark:text-slate-400">Algorithm</Label>
              <p className="text-lg font-medium text-slate-900 dark:text-white mt-1">OpenCV DNN</p>
            </div>
            <div>
              <Label className="text-slate-600 dark:text-slate-400">Training Dataset</Label>
              <p className="text-lg font-medium text-slate-900 dark:text-white mt-1">1,247 students</p>
            </div>
            <div>
              <Label className="text-slate-600 dark:text-slate-400">Total Images</Label>
              <p className="text-lg font-medium text-slate-900 dark:text-white mt-1">31,842 images</p>
            </div>
            <div>
              <Label className="text-slate-600 dark:text-slate-400">Accuracy</Label>
              <p className="text-lg font-medium text-green-600 dark:text-green-400 mt-1">99.5%</p>
            </div>
            <div>
              <Label className="text-slate-600 dark:text-slate-400">Last Updated</Label>
              <p className="text-lg font-medium text-slate-900 dark:text-white mt-1">Jan 15, 2025</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
