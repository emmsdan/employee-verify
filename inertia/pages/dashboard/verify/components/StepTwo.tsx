import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/ui/atom/card";
import { Button } from "~/ui/atom/button";
import { Progress } from "~/ui/atom/progress";
import { Search, CheckCircle, Clock } from "lucide-react";
import React, { useEffect } from "react";
import { $http } from "#inertia/services/http";

// Always send bulkRows as payload, even for single form
// Simulate streaming API call
async function fakeVerify({ bulkRows, setVerificationResult, setIsVerifying, setStep }: any) {
  setIsVerifying(true);
  const { data } = await $http.post("/employee/verify", { employees: bulkRows })
    console.log({ data });

  // Simulate API call delay
  setTimeout(() => {
    setVerificationResult({
      data: {
        status: "in_progress",
        steps: [
          { label: "Checking employment records", status: "completed" },
          { label: "Analyzing timezone overlaps", status: "pending" },
          { label: "Cross-referencing company databases", status: "pending" },
          { label: "Generating AI insights", status: "pending" },
        ],
        progress: 10
      }
    });
    console.log('progress: 10')
  }, 3000);
  setTimeout(() => {
    setVerificationResult({
      data: {
        status: "in_progress",
        steps: [
          { label: "Checking employment records", status: "completed" },
          { label: "Analyzing timezone overlaps", status: "completed" },
          { label: "Cross-referencing company databases", status: "pending" },
          { label: "Generating AI insights", status: "pending" },
        ],
        progress: 70
      }
    });
    console.log('Verifying progress... 70')
  }, 6000);
  setTimeout(() => {
    setVerificationResult({
      data: {
        status: "completed",
        employees: bulkRows?.map((row: any) => ({
            firstName: row.firstName,
            lastName: row.lastName,
            employeeEmail: row.employeeEmail,
            employeeId: row.employeeId,
            nationalId: row.nationalId,
            status: "flagged|pending|cleared",
            riskScore: 85,
            findings: [
          { type: "multipleEmployment", value: true },
          { type: "timezoneOverlap", value: true },
          { type: "recentJobStart", value: true },
        ],
        companies: [
          { name: "TechCorp Inc.", timezone: "UTC-5 (EST)", startDate: "2024-01-10" },
          { name: "Digital Solutions Ltd.", timezone: "UTC-5 (EST)", startDate: "2024-01-08" },
        ],
         })),
        aiInsights: {
          riskLevel: "High",
          attentionDivision: "Likely",
          recommendations: [
            "Schedule immediate performance review",
            "Multiple of your employees are flagged for review. this could be a sign of poor hiring practices",
            "Clarify employment terms and expectations",
            "Monitor productivity metrics closely",
          ],
        },
        steps: [
          { label: "Checking employment records", status: "completed" },
          { label: "Analyzing timezone overlaps", status: "completed" },
          { label: "Cross-referencing company databases", status: "completed" },
          { label: "Generating AI insights", status: "completed" },
        ],
        progress: 100
      }
    });
    console.log('Verifying progress... 100')

    setIsVerifying(false);
    setStep(3);
  }, 30000);
}

export default function StepTwo({
  user,
  tab,
  verificationData,
  bulkRows,
  setStep,
  setVerificationResult,
  setIsVerifying,
  isVerifying,
  verificationResult
}: any) {
  // Optionally, trigger verification on mount for streaming
  useEffect(() => { fakeVerify({ verificationData, bulkRows, setVerificationResult, setIsVerifying, setStep }); }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-space-grotesk flex items-center">
          <Search className="h-5 w-5 mr-2 animate-spin" />
          Verification in Progress
        </CardTitle>
        <CardDescription>Analyzing employee data across multiple sources...</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
         {verificationResult?.data?.steps?.map?.((step: any) => (
           <div className="flex items-center justify-between" key={step.label}>
             <span className="text-sm font-medium">{step.label}</span>
             {step.status === "completed" ? (
               <CheckCircle className="h-4 w-4 text-green-600" />
             ) : step.status === "pending" ? (
               <Clock className="h-4 w-4 text-muted-foreground" />
             ) : (
               <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
             )}
           </div>
         ))}
         
        </div>
        <Progress value={verificationResult?.data?.progress || 80} className="w-full" />
        <div className="text-center">
          <p className="text-sm text-muted-foreground">This usually takes 30-60 seconds. Please wait...</p>
        </div>
        <Button
          onClick={() => fakeVerify({ bulkRows, setVerificationResult, setIsVerifying, setStep })}
          disabled={isVerifying}
          className="w-full"
        >
          {isVerifying ? "Verifying..." : "Complete Verification"}
        </Button>
      </CardContent>
    </Card>
  );
}
