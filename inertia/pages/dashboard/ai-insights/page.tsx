"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/ui/components/ui/card"
import { Button } from "~/ui/components/ui/button"
import { Badge } from "~/ui/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/ui/components/ui/tabs"
import { Progress } from "~/ui/components/ui/progress"
import { Brain, TrendingUp, AlertTriangle, Shield, Users, Target, Zap, ChevronRight } from "lucide-react"
import { DashboardLayout } from "~/ui/components/dashboard-layout"

export default function AIInsightsPage() {
  const [selectedInsight, setSelectedInsight] = useState<string | null>(null)

  const riskAnalysis = {
    overallScore: 85,
    level: "Low Risk",
    factors: [
      { name: "Timezone Overlap", score: 95, status: "excellent" },
      { name: "Employment Duration", score: 88, status: "good" },
      { name: "Work Pattern Analysis", score: 72, status: "moderate" },
      { name: "Communication Frequency", score: 90, status: "excellent" },
    ],
  }

  const insights = [
    {
      id: "1",
      type: "risk",
      title: "Potential Attention Conflict Detected",
      description: "Employee John Doe shows overlapping work hours with another employer",
      severity: "medium",
      confidence: 78,
      recommendation: "Schedule a meeting to discuss workload distribution",
      details: "Analysis shows 4-hour daily overlap between 9 AM - 1 PM EST. This could impact productivity and focus.",
      actionable: true,
    },
    {
      id: "2",
      type: "positive",
      title: "Excellent Work-Life Balance",
      description: "Sarah Johnson maintains clear boundaries between multiple roles",
      severity: "low",
      confidence: 92,
      recommendation: "Consider this employee for additional responsibilities",
      details: "No timezone conflicts detected. Clear separation between work schedules.",
      actionable: false,
    },
    {
      id: "3",
      type: "warning",
      title: "Unusual Communication Pattern",
      description: "Mike Chen's response times vary significantly across employers",
      severity: "high",
      confidence: 85,
      recommendation: "Investigate potential priority conflicts",
      details: "Response time to your messages: 2.3 hours avg. Response time to other employer: 0.8 hours avg.",
      actionable: true,
    },
  ]

  const trends = [
    { metric: "Employee Retention", value: 94, change: +5, period: "vs last month" },
    { metric: "Verification Accuracy", value: 98, change: +2, period: "vs last month" },
    { metric: "Risk Score Average", value: 23, change: -8, period: "vs last month" },
    { metric: "Alert Response Time", value: 87, change: +12, period: "vs last month" },
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-100 text-red-800 border-red-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "low":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getInsightIcon = (type: string) => {
    switch (type) {
      case "risk":
        return <AlertTriangle className="h-5 w-5 text-red-500" />
      case "warning":
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />
      case "positive":
        return <Shield className="h-5 w-5 text-green-500" />
      default:
        return <Brain className="h-5 w-5 text-blue-500" />
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold font-space-grotesk">AI Insights</h1>
          <p className="text-muted-foreground">AI-powered analysis and recommendations for your workforce</p>
        </div>

        {/* Overview Cards */}
        <div className="grid md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Overall Risk Score</CardTitle>
              <Brain className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{riskAnalysis.overallScore}/100</div>
              <p className="text-xs text-muted-foreground">{riskAnalysis.level}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Insights</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{insights.length}</div>
              <p className="text-xs text-muted-foreground">Requiring attention</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Employees Analyzed</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24</div>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">AI Confidence</CardTitle>
              <Zap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">87%</div>
              <p className="text-xs text-muted-foreground">Average accuracy</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="insights" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="insights">AI Insights</TabsTrigger>
            <TabsTrigger value="risk-analysis">Risk Analysis</TabsTrigger>
            <TabsTrigger value="trends">Trends</TabsTrigger>
          </TabsList>

          <TabsContent value="insights" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  AI-Generated Insights
                </CardTitle>
                <CardDescription>Actionable recommendations based on employee behavior analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {insights.map((insight) => (
                    <div
                      key={insight.id}
                      className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors cursor-pointer"
                      onClick={() => setSelectedInsight(selectedInsight === insight.id ? null : insight.id)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3 flex-1">
                          {getInsightIcon(insight.type)}
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h4 className="font-semibold">{insight.title}</h4>
                              <Badge className={getSeverityColor(insight.severity)}>{insight.severity} risk</Badge>
                              <Badge variant="outline">{insight.confidence}% confidence</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">{insight.description}</p>
                            <p className="text-sm font-medium text-primary">{insight.recommendation}</p>

                            {selectedInsight === insight.id && (
                              <div className="mt-4 p-3 bg-muted/50 rounded-md">
                                <p className="text-sm">{insight.details}</p>
                                {insight.actionable && (
                                  <div className="flex gap-2 mt-3">
                                    <Button size="sm">Take Action</Button>
                                    <Button size="sm" variant="outline">
                                      Dismiss
                                    </Button>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                        <ChevronRight
                          className={`h-4 w-4 text-muted-foreground transition-transform ${
                            selectedInsight === insight.id ? "rotate-90" : ""
                          }`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="risk-analysis" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Risk Assessment Breakdown</CardTitle>
                  <CardDescription>Detailed analysis of risk factors</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {riskAnalysis.factors.map((factor, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{factor.name}</span>
                        <span className="text-sm text-muted-foreground">{factor.score}/100</span>
                      </div>
                      <Progress value={factor.score} className="h-2" />
                      <Badge
                        variant="outline"
                        className={
                          factor.status === "excellent"
                            ? "text-green-600"
                            : factor.status === "good"
                              ? "text-blue-600"
                              : factor.status === "moderate"
                                ? "text-yellow-600"
                                : "text-red-600"
                        }
                      >
                        {factor.status}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Risk Mitigation Strategies</CardTitle>
                  <CardDescription>AI-recommended actions to reduce risks</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                      <div>
                        <h4 className="font-medium">Implement Staggered Schedules</h4>
                        <p className="text-sm text-muted-foreground">
                          Reduce timezone overlaps by adjusting work hours for employees with multiple commitments.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                      <div>
                        <h4 className="font-medium">Regular Check-ins</h4>
                        <p className="text-sm text-muted-foreground">
                          Schedule weekly one-on-ones with employees showing attention conflict patterns.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                      <div>
                        <h4 className="font-medium">Performance Monitoring</h4>
                        <p className="text-sm text-muted-foreground">
                          Set up automated alerts for productivity metrics and response time changes.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="trends" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {trends.map((trend, index) => (
                <Card key={index}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-base font-medium">{trend.metric}</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{trend.value}%</div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <span className={trend.change > 0 ? "text-green-600" : "text-red-600"}>
                        {trend.change > 0 ? "+" : ""}
                        {trend.change}%
                      </span>
                      <span>{trend.period}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Predictive Analytics</CardTitle>
                <CardDescription>AI predictions for the next 30 days</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                    <div>
                      <h4 className="font-medium text-blue-900 dark:text-blue-100">Employee Retention Forecast</h4>
                      <p className="text-sm text-blue-800 dark:text-blue-200">Expected to increase by 3-5%</p>
                    </div>
                    <Badge className="bg-blue-100 text-blue-800">High Confidence</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg">
                    <div>
                      <h4 className="font-medium text-yellow-900 dark:text-yellow-100">Risk Alert Volume</h4>
                      <p className="text-sm text-yellow-800 dark:text-yellow-200">Likely to decrease by 10-15%</p>
                    </div>
                    <Badge className="bg-yellow-100 text-yellow-800">Medium Confidence</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
