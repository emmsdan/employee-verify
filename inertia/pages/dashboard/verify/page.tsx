"use client"

import { useState, useRef } from "react"
import { DashboardLayout } from "~/ui/components/dashboard-layout"
import StepOne from "./components/StepOne"
import StepTwo from "./components/StepTwo"
import StepThree from "./components/StepThree"

export default function VerifyEmployeePage({ user, ...props }) {
  const [step, setStep] = useState(1);
  const [tab, setTab] = useState<'individual' | 'bulk'>('individual');
  const [verificationData, setVerificationData] = useState({
    firstName: "",
    lastName: "",
    nationalIdType: "",
    nationalId: "",
    employerEmail: "",
    employeeEmail: "",
    employeeId: "",
    notes: "",
  });
  const [bulkRows, setBulkRows] = useState<any[]>([]);
  const [bulkInvalidRows, setBulkInvalidRows] = useState<any[]>([]);
  const [verificationResult, setVerificationResult] = useState<any>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  return (
    <DashboardLayout userRole="employer">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold font-space-grotesk text-foreground">Employee Verification</h1>
          <p className="text-muted-foreground font-dm-sans">
            Verify if an employee is working at multiple companies simultaneously
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step >= 1 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
            >
              1
            </div>
            <span className="text-sm font-medium">Enter Details</span>
          </div>
          <div className="flex-1 h-px bg-border" />
          <div className="flex items-center space-x-2">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step >= 2 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
            >
              2
            </div>
            <span className="text-sm font-medium">Verification</span>
          </div>
          <div className="flex-1 h-px bg-border" />
          <div className="flex items-center space-x-2">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step >= 3 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
            >
              3
            </div>
            <span className="text-sm font-medium">Results</span>
          </div>
        </div>

        {/* Step 1: Enter Employee Details or Bulk Upload */}
        {step === 1 && (
          <StepOne
            user={user}
            tab={tab}
            setTab={setTab}
            verificationData={verificationData}
            setVerificationData={setVerificationData}
            bulkRows={bulkRows}
            setBulkRows={setBulkRows}
            bulkInvalidRows={bulkInvalidRows}
            setBulkInvalidRows={setBulkInvalidRows}
            setStep={setStep}
          />
        )}

        {/* Step 2: Verification in Progress */}
        {step === 2 && (
          <StepTwo
            user={user}
            tab={tab}
            verificationData={verificationData}
            bulkRows={bulkRows}
            setStep={setStep}
            setVerificationResult={setVerificationResult}
            setIsVerifying={setIsVerifying}
            isVerifying={isVerifying}
            verificationResult={verificationResult}
          />
        )}

        {/* Step 3: Verification Results */}
        {step === 3 && verificationResult && (
          <StepThree
            user={user}
            tab={tab}
            verificationResult={verificationResult}
            bulkRows={bulkRows}
            setStep={setStep}
          />
        )}
      </div>
    </DashboardLayout>
  );
}
