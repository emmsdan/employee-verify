"use client"

import { useState } from "react"
import { Button } from "~/ui/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/ui/components/ui/card"
import { Input } from "~/ui/components/ui/input"
import { Label } from "~/ui/components/ui/label"
import { Switch } from "~/ui/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/ui/components/ui/tabs"
import { Badge } from "~/ui/components/ui/badge"
import { Separator } from "~/ui/components/ui/separator"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/ui/components/ui/select"
import { Textarea } from "~/ui/components/ui/textarea"
import {
  Settings,
  Key,
  Globe,
  Bell,
  User,
  Shield,
  Copy,
  RefreshCw,
  Eye,
  EyeOff,
  Plus,
  Trash2,
  CreditCard,
  Clock,
} from "lucide-react"
import { DashboardLayout } from "~/ui/components/dashboard-layout"

export default function SettingsPage() {
  const [showApiKey, setShowApiKey] = useState(false)
  const [showApiSecret, setShowApiSecret] = useState(false)
  const [timezones, setTimezones] = useState(["UTC+1 (Lagos)", "UTC-5 (New York)"])
  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    smsAlerts: false,
    pushNotifications: true,
    weeklyReports: true,
    securityAlerts: true,
    automatedVerification: false,
  })
  const [employmentClashDuration, setEmploymentClashDuration] = useState("30")

  const generateApiCredentials = () => {
    console.log("[v0] Generating new API credentials")
  }

  const addTimezone = () => {
    setTimezones([...timezones, "Select timezone"])
  }

  const removeTimezone = (index: number) => {
    setTimezones(timezones.filter((_, i) => i !== index))
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold font-space-grotesk">Settings</h1>
          <p className="text-muted-foreground">Manage your account preferences and configurations</p>
        </div>

        <Tabs defaultValue="general" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="general" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              General
            </TabsTrigger>
            <TabsTrigger value="api" className="flex items-center gap-2">
              <Key className="h-4 w-4" />
              API Keys
            </TabsTrigger>
            <TabsTrigger value="timezones" className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              Timezones
            </TabsTrigger>
            <TabsTrigger value="alerts" className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              Alerts
            </TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Profile Information
                </CardTitle>
                <CardDescription>Update your account details and preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" defaultValue="John" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" defaultValue="Doe" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" defaultValue="john.doe@company.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Company Name</Label>
                  <Input id="company" defaultValue="Tech Solutions Ltd" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role">Role</Label>
                  <Select defaultValue="employer">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="employer">Employer</SelectItem>
                      <SelectItem value="employee">Employee</SelectItem>
                      <SelectItem value="admin">Administrator</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button>Save Changes</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Security Settings
                </CardTitle>
                <CardDescription>Manage your account security and authentication</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Two-Factor Authentication</Label>
                    <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                  </div>
                  <Switch />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Session Timeout</Label>
                    <p className="text-sm text-muted-foreground">Auto-logout after inactivity</p>
                  </div>
                  <Select defaultValue="30">
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 minutes</SelectItem>
                      <SelectItem value="30">30 minutes</SelectItem>
                      <SelectItem value="60">1 hour</SelectItem>
                      <SelectItem value="120">2 hours</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button variant="outline">Change Password</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="api" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Key className="h-5 w-5" />
                  API Credentials
                </CardTitle>
                <CardDescription>Generate and manage your API keys for programmatic access</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>API Key</Label>
                    <div className="flex items-center gap-2">
                      <Input
                        type={showApiKey ? "text" : "password"}
                        value="rme_live_sk_1234567890abcdef"
                        readOnly
                        className="font-mono"
                      />
                      <Button variant="outline" size="icon" onClick={() => setShowApiKey(!showApiKey)}>
                        {showApiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                      <Button variant="outline" size="icon">
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>API Secret</Label>
                    <div className="flex items-center gap-2">
                      <Input
                        type={showApiSecret ? "text" : "password"}
                        value="rme_secret_abcdef1234567890"
                        readOnly
                        className="font-mono"
                      />
                      <Button variant="outline" size="icon" onClick={() => setShowApiSecret(!showApiSecret)}>
                        {showApiSecret ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                      <Button variant="outline" size="icon">
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button onClick={generateApiCredentials} className="flex items-center gap-2">
                    <RefreshCw className="h-4 w-4" />
                    Regenerate Credentials
                  </Button>
                  <Badge variant="secondary">Last generated: 2 days ago</Badge>
                </div>

                <div className="bg-muted/50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">API Usage Guidelines</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Keep your API credentials secure and never share them publicly</li>
                    <li>• Use HTTPS for all API requests</li>
                    <li>• Rate limit: 1000 requests per hour</li>
                    <li>• Include your API key in the Authorization header</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="timezones" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  Timezone Configuration
                </CardTitle>
                <CardDescription>Manage timezones for employment verification and overlap detection</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Enable Timezone Verification</Label>
                    <p className="text-sm text-muted-foreground">Automatically detect timezone overlaps</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <Separator />

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Active Timezones</Label>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={addTimezone}
                      className="flex items-center gap-2 bg-transparent"
                    >
                      <Plus className="h-4 w-4" />
                      Add Timezone
                    </Button>
                  </div>

                  <div className="space-y-3">
                    {timezones.map((timezone, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Select defaultValue={timezone}>
                          <SelectTrigger className="flex-1">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="UTC+1 (Lagos)">UTC+1 (Lagos)</SelectItem>
                            <SelectItem value="UTC-5 (New York)">UTC-5 (New York)</SelectItem>
                            <SelectItem value="UTC+0 (London)">UTC+0 (London)</SelectItem>
                            <SelectItem value="UTC+8 (Singapore)">UTC+8 (Singapore)</SelectItem>
                            <SelectItem value="UTC-8 (Los Angeles)">UTC-8 (Los Angeles)</SelectItem>
                          </SelectContent>
                        </Select>
                        {timezones.length > 1 && (
                          <Button variant="outline" size="icon" onClick={() => removeTimezone(index)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2 text-blue-900 dark:text-blue-100">Timezone Credits</h4>
                  <p className="text-sm text-blue-800 dark:text-blue-200 mb-2">
                    You have 2 free timezones. Additional timezones cost 50 credits each.
                  </p>
                  <Badge variant="secondary">Current: {timezones.length} timezones</Badge>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="alerts" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Alert Configuration
                </CardTitle>
                <CardDescription>Configure how and when you receive notifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2 text-blue-900 dark:text-blue-100 flex items-center">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Alert Pricing
                  </h4>
                  <p className="text-sm text-blue-800 dark:text-blue-200 mb-2">
                    Each alert sent costs 2 credit units. Manage your alert preferences to control costs.
                  </p>
                  <Badge variant="secondary">Current balance: 89 credits</Badge>
                </div>

                <Separator />

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Email Alerts</Label>
                      <p className="text-sm text-muted-foreground">Receive alerts via email (2 credits per alert)</p>
                    </div>
                    <Switch
                      checked={notifications.emailAlerts}
                      onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, emailAlerts: checked }))}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>SMS Alerts</Label>
                      <p className="text-sm text-muted-foreground">
                        Receive critical alerts via SMS (2 credits per alert)
                      </p>
                    </div>
                    <Switch
                      checked={notifications.smsAlerts}
                      onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, smsAlerts: checked }))}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Push Notifications</Label>
                      <p className="text-sm text-muted-foreground">Browser push notifications (2 credits per alert)</p>
                    </div>
                    <Switch
                      checked={notifications.pushNotifications}
                      onCheckedChange={(checked) =>
                        setNotifications((prev) => ({ ...prev, pushNotifications: checked }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Automated Verification</Label>
                      <p className="text-sm text-muted-foreground">Automatically verify employees on schedule</p>
                    </div>
                    <Switch
                      checked={notifications.automatedVerification}
                      onCheckedChange={(checked) =>
                        setNotifications((prev) => ({ ...prev, automatedVerification: checked }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Weekly Reports</Label>
                      <p className="text-sm text-muted-foreground">Summary of verification activities</p>
                    </div>
                    <Switch
                      checked={notifications.weeklyReports}
                      onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, weeklyReports: checked }))}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Security Alerts</Label>
                      <p className="text-sm text-muted-foreground">Login attempts and security events</p>
                    </div>
                    <Switch
                      checked={notifications.securityAlerts}
                      onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, securityAlerts: checked }))}
                    />
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <div>
                    <Label className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      Employment Duration Clash Alert
                    </Label>
                    <p className="text-sm text-muted-foreground mb-3">
                      Set how long employment durations must overlap before triggering an alert
                    </p>
                    <div className="flex items-center gap-4">
                      <Select value={employmentClashDuration} onValueChange={setEmploymentClashDuration}>
                        <SelectTrigger className="w-48">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="7">7 days</SelectItem>
                          <SelectItem value="14">14 days</SelectItem>
                          <SelectItem value="30">30 days</SelectItem>
                          <SelectItem value="60">60 days</SelectItem>
                          <SelectItem value="90">90 days</SelectItem>
                        </SelectContent>
                      </Select>
                      <Badge variant="outline">40 credits per edit</Badge>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <Label>Alert Frequency</Label>
                  <Select defaultValue="immediate">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="immediate">Immediate</SelectItem>
                      <SelectItem value="hourly">Hourly Digest</SelectItem>
                      <SelectItem value="daily">Daily Digest</SelectItem>
                      <SelectItem value="weekly">Weekly Digest</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-4">
                  <Label htmlFor="alertEmail">Alert Email Address</Label>
                  <Input
                    id="alertEmail"
                    type="email"
                    defaultValue="alerts@company.com"
                    placeholder="Enter email for alerts"
                  />
                </div>

                <div className="space-y-4">
                  <Label htmlFor="customMessage">Custom Alert Message</Label>
                  <Textarea
                    id="customMessage"
                    placeholder="Add a custom message to include in alerts..."
                    className="min-h-20"
                  />
                </div>

                <Button>Save Alert Settings</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
