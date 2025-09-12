"use client"

import { useState } from "react"
import { Button } from "~/ui/atom/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/ui/atom/card"
import { Input } from "~/ui/atom/input"
import { Label } from "~/ui/atom/label"
import { Checkbox } from "~/ui/atom/checkbox"
import { Shield, ArrowLeft, Mail, Phone, Key } from "lucide-react"
import { Link } from "~/ui/components/link"
import { $http } from "~/services/http"
import { toast } from "~/ui/atom/use-toast"
import navigateTo from "~/utils/router"

export default function ForgotPasswordPage() {
  const [authMethod, setAuthMethod] = useState<"email" | "otp">("email")
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    otp: "",
  })

  const methods = [

    {
      icon: <Mail className="h-5 w-5" />,
      label: <span>Email & Password</span>, name: "email",
      enabled: true
    },
    // {
    //   icon: <Phone className="h-5 w-5" />,
    //   label: <span>Phone & OTP</span>, name: "phoone"
    // },
    // {
    //   icon: <Key className="h-5 w-5" />,
    //   label: <span>API Pass</span>, name: "api",
    //   enabled: true

    // },

  ]

  const handleSubmit = async () => {
    if (authMethod === 'otp' && (formData?.password?.length < 8 || !formData.email || !formData.otp)) return;
    if (authMethod === 'email' && !formData.email) return;
    const url = authMethod === 'email' ? "/auth/forgot-password" : "/auth/reset-password"
    $http.post(url, formData)
      .then(() => {
        if( authMethod === 'otp') {
          toast.success("Password changed successfully!")
          navigateTo('/auth/login')
          return
        }
        setAuthMethod('otp')
        toast.success("Password reset link sent successfully!")
      })
      .catch((error) => {
        console.log(error)
        toast.error("Invalid user credentials")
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
            <Shield className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold font-space-grotesk">Rateme.ng</h1>
          </div>
          <p className="text-muted-foreground font-dm-sans">Reset your account password</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="font-space-grotesk">Password Reset</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Authentication Method Selection */}
            <div>
              <Label className="text-base font-medium font-space-grotesk mb-4 block">Reset Method</Label>
              <div className="space-y-3">
                {methods.filter(d => d.enabled).map(method => (
                  <Button
                    variant={authMethod === method.name ? "background" : "outline"}
                    className="w-full justify-start space-x-3"
                    onClick={() => setAuthMethod(method.name as any)}
                  >
                    {method.icon}
                    {method.label}
                  </Button>
                ))
                }
              </div>
            </div>

            {/* Email Login Form */}
            {authMethod === "email" && (
              <>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                    />
                  </div>

                </div>

                <Button onClick={handleSubmit} className="w-full" variant={'secondary'}>
                  Get Reset Password Link
                </Button>
                </>
            )}

            {authMethod === "otp" && (
              <>
                <div className="space-y-4">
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

                  <div>
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))}
                    />
                  </div>
                  <Button disabled={!formData.otp || !formData.password} onClick={handleSubmit} className="w-full" variant={'secondary'}>
                    Verify & Save Password
                  </Button>
                </div>

              </>
            )}

          </CardContent>
        </Card>

        <div className="text-center mt-6">
          {formData.email && authMethod === 'otp' && (
            <Button onClick={resend} variant={'ghost'} className="border-none text-sm text-muted-foreground cursor-pointer text-primary hover:underline">
              Resend verification code
            </Button>
          )}
          <p className="text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link href="/auth/register" className="text-primary hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
