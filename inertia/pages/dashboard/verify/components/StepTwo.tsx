import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/ui/atom/card";
import { Button } from "~/ui/atom/button";
import { Progress } from "~/ui/atom/progress";
import { Search, CheckCircle, Clock } from "lucide-react";
import React, { useEffect } from "react";
import { $http } from "#inertia/services/http";

// Always send bulkRows as payload, even for single form
// Stream API call using fetch and NDJSON
async function streamVerifyApi({ bulkRows, setVerificationResult, setIsVerifying, setStep }: any) {
  setIsVerifying(true);
  try {
      // Get CSRF token from cookie (AdonisJS default: XSRF-TOKEN or XSRF-TOKEN)
      function getCookie(name: string) {
        const value = `; ${document.cookie}`;
        const parts = value.split(`; ${name}=`);
        if (parts.length === 2) return parts.pop()?.split(';').shift();
      }
      const csrfToken = getCookie('XSRF-TOKEN');
      const res = await fetch("/api/employee/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/x-ndjson",
          ...(csrfToken ? { 'X-XSRF-TOKEN': decodeURIComponent(csrfToken) } : {}),
        },
        body: JSON.stringify({ employees: bulkRows }),
        credentials: "include", // Send cookies (CSRF, session, etc)
    });
    if (!res.body) throw new Error("No response body");
    const reader = res.body.getReader();
    let buffer = "";
    let done = false;
    while (!done) {
      const { value, done: doneReading } = await reader.read();
      done = doneReading;
      if (value) {
        buffer += new TextDecoder().decode(value);
        let lines = buffer.split("\n");
        buffer = lines.pop() || "";
        for (const line of lines) {
          if (!line.trim()) continue;
          try {
            const json = JSON.parse(line);
            setVerificationResult(json);
            // Optionally, check for completion and move to next step
            if (json?.data?.progress >= 100) {
              setIsVerifying(false);
              setStep(3);
            }
          } catch (e) {
            // Ignore parse errors for incomplete lines
          }
        }
      }
    }
  } catch (err) {
    setIsVerifying(false);
    // Optionally, show error to user
  }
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
  useEffect(() => { streamVerifyApi({ verificationData, bulkRows, setVerificationResult, setIsVerifying, setStep }); }, []);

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
          onClick={() => streamVerifyApi({ bulkRows, setVerificationResult, setIsVerifying, setStep })}
          disabled={isVerifying}
          className="w-full"
        >
          {isVerifying ? "Verifying..." : "Complete Verification"}
        </Button>
      </CardContent>
    </Card>
  );
}
