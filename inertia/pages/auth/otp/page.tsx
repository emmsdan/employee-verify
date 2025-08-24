"use client"

import React, { useState } from "react"
import { Button } from "~/ui/atom/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/ui/atom/card"
import { Input } from "~/ui/atom/input"
import { Label } from "~/ui/atom/label"
import { Checkbox } from "~/ui/atom/checkbox"
import { Shield, ArrowLeft, Mail, Phone, Key } from "lucide-react"
import {Link} from "~/ui/components/link"
import { useSessionStorage } from "@uidotdev/usehooks"
import { otpVerificationSessionKey } from "~/stores/session"
import { $http } from "~/services/http"
import { Toaster } from "sonner"
import { toast } from "~/ui/atom/use-toast"
import navigateTo from "~/utils/router"

export default function LoginPage() {

  const [otpVerification, clearVerification] = useSessionStorage<any>(otpVerificationSessionKey, null);
  const [formData, setFormData] = useState({
    email: otpVerification?.email || "",
    otp: "",
  })

  const submit = async () => {
    if (formData?.otp?.length !== 8 || !formData.email) return;

    $http.post("/auth/verify-token", formData)
      .then((response) => {
        toast.success("Registration Successful. Continue to login.")
        clearVerification(undefined)
        navigateTo('/auth/login')
        // Handle successful response
      })
      .catch((error) => {
        console.log(error)
        // Handle error
        toast.error("Invalid OTP. Please try again.")
      });
  }

  const resend = async () => {
    $http.post("/auth/resend-token", { email: formData.email })
      .then((response) => {
        toast.success("OTP resent successfully.")
      })
      .catch((error) => {
        console.log(error)
        toast.error("Failed to resend OTP.")
      });
  }

  React.useEffect(() => {
      submit()
  }, [formData])

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-muted-foreground hover:text-foreground mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to home</span>
          </Link>
          <div className="flex items-center justify-center space-x-2 mb-4">
            {/* <Shield className="h-8 w-8 text-primary" /> */}
            <h1 className="text-2xl font-bold font-space-grotesk">Rateme.ng</h1>
          </div>
          {/* <p className="text-muted-foreground font-dm-sans">Verify account</p> */}
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="font-space-grotesk"></CardTitle>
            <CardDescription className="font-dm-sans">Enter your verification code</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label htmlFor="otp">Verification Code</Label>
              <Input
                id="otp"
                type="text"
                placeholder="EV000000"
                value={formData.otp}
                onChange={(e) => setFormData((prev) => ({ ...prev, otp: e.target.value }))}
                className="!text-4xl text-center"
                maxLength={8}
              />
            </div>
            { (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    disabled
                  />
                </div>
              </div>
            )}



            <Button className="w-full" variant={'secondary'} asChild>
              Sign In
            </Button>
          </CardContent>
        </Card>

        <div className="text-center mt-6">
          <Button onClick={resend} variant={'ghost'} className="border-none text-sm text-muted-foreground cursor-pointer text-primary hover:underline">
            Resend verification code
          </Button>
        </div>
      </div>
    </div>
  )
}
