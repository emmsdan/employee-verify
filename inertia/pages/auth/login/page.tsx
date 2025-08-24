"use client"

import { useState } from "react"
import { Button } from "~/ui/atom/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/ui/atom/card"
import { Input } from "~/ui/atom/input"
import { Label } from "~/ui/atom/label"
import { Checkbox } from "~/ui/atom/checkbox"
import { Shield, ArrowLeft, Mail, Phone, Key } from "lucide-react"
import {Link} from "~/ui/components/link"
import { $http } from "~/services/http"
import { toast } from "~/ui/atom/use-toast"
import navigateTo from "~/utils/router"

export default function LoginPage() {
  const [authMethod, setAuthMethod] = useState<"email" | "phone" | "api">("email")
  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    password: "",
    apiKey: "",
    rememberMe: false,
  })

  const methods = [

    {
      icon: <Mail className="h-5 w-5" />,
      label: <span>Email & Password</span>, name: "email",
      enabled: true
    },
    {
      icon: <Phone className="h-5 w-5" />,
      label: <span>Phone & OTP</span>, name: "phoone"
    },
    {
      icon: <Key className="h-5 w-5" />,
      label: <span>API Pass</span>, name: "api",
      enabled: true

    },

  ]

  const handleSubmit = async () => {
    if (formData?.password?.length < 8 || !formData.email) return;

    $http.post("/auth/login", formData)
      .then((response) => {
        toast.success("Login Successful. Welcome back!")
        navigateTo('/dashboard')
      })
      .catch((error) => {
        toast.error("Invalid user credentials")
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
          <p className="text-muted-foreground font-dm-sans">Sign in to your account</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="font-space-grotesk">Welcome Back</CardTitle>
            <CardDescription className="font-dm-sans">Choose your preferred sign-in method</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Authentication Method Selection */}
            <div>
              <Label className="text-base font-medium font-space-grotesk mb-4 block">Sign In Method</Label>
              <div className="space-y-3">
                {methods.filter(d => d.enabled).map(method =>(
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
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="remember"
                      checked={formData.rememberMe}
                      onCheckedChange={(checked) =>
                        setFormData((prev) => ({ ...prev, rememberMe: checked as boolean }))
                      }
                    />
                    <Label htmlFor="remember" className="text-sm">
                      Remember me
                    </Label>
                  </div>
                  <Link href="/auth/forgot-password" className="text-sm text-primary hover:underline">
                    Forgot password?
                  </Link>
                </div>
              </div>
            )}

            {/* Phone Login Form */}
            {authMethod === "phone" && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    value={formData.phone}
                    onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                  />
                </div>
                <Button className="w-full">Send OTP</Button>
              </div>
            )}

            {/* API Key Login Form */}
            {authMethod === "api" && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="apiKey">API Pass</Label>
                  <Input
                    id="apiKey"
                    type="password"
                    placeholder="Enter your API Pass"
                    value={formData.apiKey}
                    onChange={(e) => setFormData((prev) => ({ ...prev, apiKey: e.target.value }))}
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  API Pass are used for programmatic access and enterprise integrations.
                </p>
              </div>
            )}

            <Button onClick={handleSubmit} className="w-full" variant={'secondary'}>
              Sign In
            </Button>
          </CardContent>
        </Card>

        <div className="text-center mt-6">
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
