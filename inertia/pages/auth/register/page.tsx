
"use client"

import { Shield, ArrowLeft } from "lucide-react"
import { Link } from "~/ui/components/link"
import { Toaster } from "~/ui/atom/sonner"
import { RegisterForm } from "~/organisms/RegisterForm"

export default function RegisterPage() {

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
          <p className="text-muted-foreground font-dm-sans">Create your account to get started</p>
        </div>
        <Toaster position="top-center" />
        <RegisterForm />
        <div className="text-center mt-6">
          <p className="text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link href="/auth/login" className="text-primary hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
