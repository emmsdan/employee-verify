import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/ui/atom/card";
import { Badge } from "~/ui/atom/badge";
import { Progress } from "~/ui/atom/progress";
import { Button } from "~/ui/atom/button";
import { AlertTriangle, Globe, Clock, Brain, CheckCircle } from "lucide-react";
import React from "react";

export default function StepThree({
    user,
    tab,
    verificationResult,
    bulkRows,
    setStep
}: any) {
    const [currentEmployee, setCurrentEmployee] = React.useState(0);
    const data = verificationResult?.data || {};
    const steps = data.steps || [];

    // Show details for the first employee (for single view)
    const employees = data.employees || [];
    const employee = employees[currentEmployee || 0] || {};
    // Support new API shape: verificationResult.data
    const companies = employee?.companies || [];
    const aiInsights = data.aiInsights || {};
    const findings = employee?.findings || [];
    const riskScore = employee?.riskScore || 50;
    const status = data.status;

    const next = () => {
        if (currentEmployee < employees.length - 1) {
            setCurrentEmployee(currentEmployee + 1);
        } else {
            setCurrentEmployee(0);
        }
    };
    const prev = () => {
        if (currentEmployee > 0) {
            setCurrentEmployee(currentEmployee - 1);
        }
    };

    const buttonNext = <div className="flex justify-between">
        <Button disabled={currentEmployee === 0} onClick={prev}>View Previous Employee</Button>
        <Button disabled={currentEmployee === employees.length - 1} onClick={next}>View Next Employee</Button>
    </div>
    return (
        <div className="space-y-6">
            {/* Results Summary */}
            <Card>
                <CardHeader>
                    <CardTitle className="font-space-grotesk flex items-center">
                        <AlertTriangle className="h-5 w-5 mr-2 text-red-600" />
                        Verification Complete - {status ? status.toUpperCase() : "Result"}
                    </CardTitle>
                    <CardDescription>
                        {`Employee verification completed on ${new Date().toLocaleDateString()}`}
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <h3 className="font-semibold mb-2">Employee Details</h3>
                            <div className="space-y-2 text-sm">
                                <p>
                                    <span className="font-medium">Name:</span> {employee.firstName} {employee.lastName}
                                </p>
                                <p>
                                    <span className="font-medium">Email:</span> {employee.employeeEmail}
                                </p>
                                <p>
                                    <span className="font-medium">Employee ID:</span> {employee.employeeId}
                                </p>
                                <p>
                                    <span className="font-medium">National ID:</span> {employee.nationalId} (
                                    {employee.nationalIdType?.toUpperCase && employee.nationalIdType?.toUpperCase()})
                                </p>
                                {/* Optionally add joinDate if present */}
                                {employee.joinDate && (
                                    <p>
                                        <span className="font-medium">Join Date:</span> {employee.joinDate}
                                    </p>
                                )}
                            </div>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-2">Risk Assessment</h3>
                            <div className="space-y-3">
                                <div>
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="text-sm font-medium">Risk Score</span>
                                        <Badge variant="destructive">{riskScore}%</Badge>
                                    </div>
                                    <Progress value={riskScore} className="h-2" />
                                </div>
                                <Badge variant={riskScore < 40 ? "default" : riskScore < 70 ? "warning" : "destructive"} className="w-full justify-center">
                                    {status ? status.toUpperCase() : "HIGH RISK - IMMEDIATE ATTENTION REQUIRED"}
                                </Badge>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
            {/* Steps Progress (streaming steps) */}
            {steps.length > 0 && (
                <Card>
                    <CardHeader>
                        <CardTitle className="font-space-grotesk">Verification Steps</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ol className="space-y-2">
                            {steps.map((step: any, idx: number) => (
                                <li key={idx} className="flex items-center gap-2">
                                    {step.status === "completed" ? (
                                        <CheckCircle className="h-4 w-4 text-green-600" />
                                    ) : step.status === "failed" ? (
                                        <AlertTriangle className="h-4 w-4 text-red-600" />
                                    ) : (
                                        <Clock className="h-4 w-4 text-muted-foreground animate-spin" />
                                    )}
                                    <span>{step.label}</span>
                                    <Badge variant={step.status === "completed" ? "secondary" : step.status === "failed" ? "destructive" : "outline"}>
                                        {step.status.toUpperCase()}
                                    </Badge>
                                </li>
                            ))}
                        </ol>
                    </CardContent>
                </Card>
            )}
            {/* Findings */}
            <Card>
                <CardHeader>
                    <CardTitle className="font-space-grotesk">Verification Findings</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid md:grid-cols-3 gap-4">
                        {findings.map((finding: any, idx: number) => (
                            <div key={idx} className="flex items-center space-x-3 p-3 border border-red-200 bg-red-50 rounded-lg">
                                {finding.type === "multipleEmployment" && <AlertTriangle className="h-5 w-5 text-red-600" />}
                                {finding.type === "timezoneOverlap" && <Globe className="h-5 w-5 text-red-600" />}
                                {finding.type === "recentJobStart" && <Clock className="h-5 w-5 text-red-600" />}
                                <div>
                                    <p className="font-medium text-red-900">{finding.type.replace(/([A-Z])/g, ' $1').replace(/^./, (str: string) => str.toUpperCase())}</p>
                                    <p className="text-sm text-red-700">{finding.value === true ? "Detected" : "Not detected"}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
            {/* Company Details */}
            <Card>
                <CardHeader>
                    <CardTitle className="font-space-grotesk">Employment History</CardTitle>
                    <CardDescription>Companies where this employee is currently active</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {companies.map((company: any, index: number) => (
                            <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                                <div>
                                    <p className="font-medium">{company.name}</p>
                                    <p className="text-sm text-muted-foreground">Started: {company.startDate}</p>
                                </div>
                                <div className="text-right">
                                    <Badge variant="outline">{company.timezone}</Badge>
                                    <p className="text-sm text-muted-foreground mt-1">Active</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
            {/* AI Insights */}
            <Card>
                <CardHeader>
                    <CardTitle className="font-space-grotesk flex items-center">
                        <Brain className="h-5 w-5 mr-2 text-primary" />
                        AI-Powered Insights
                    </CardTitle>
                    <CardDescription>GPT-5 analysis and recommendations</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <h4 className="font-medium mb-2">Risk Analysis</h4>
                            <div className="space-y-2 text-sm">
                                <p>
                                    <span className="font-medium">Risk Level:</span> {aiInsights.riskLevel}
                                </p>
                                <p>
                                    <span className="font-medium">Attention Division:</span>{" "}
                                    {aiInsights.attentionDivision}
                                </p>
                            </div>
                        </div>
                        <div>
                            <h4 className="font-medium mb-2">Recommendations</h4>
                            <ul className="space-y-1 text-sm">
                                {(aiInsights.recommendations || []).map((rec: string, index: number) => (
                                    <li key={index} className="flex items-start space-x-2">
                                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                                        <span>{rec}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </CardContent>
            </Card>
            {/* Actions */}
            <div className="flex space-x-4">
                <Button onClick={() => setStep(1)} variant="outline" className="flex-1">
                    Verify Another Employee
                </Button>
                <Button className="flex-1">Generate Report</Button>
            </div>
            {buttonNext}
        </div>
    );
}
