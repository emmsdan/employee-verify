import { Button } from "~/ui/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/ui/components/ui/card"
import { Badge } from "~/ui/components/ui/badge"
import { Shield, Users, CreditCard, Brain, ArrowRight, CheckCircle, Clock, Globe } from "lucide-react"
import { Head } from '@inertiajs/react'
import { Header } from "~/ui/components/header"
import CTASection from "~/ui/organism/cta-section"
import PricingSection from "~/ui/organism/pricing-section"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Head title="Rateme.ng - Employee Verification Platform" />

{/* <HeroSection /> */}
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <Header />
      </header>
      <section className=" bg-gradient-to-tr from-primary/10 to-primary/8 h-[6rem] w-full mt-[-6rem]" />

      <section className="py-20 px-4 relative overflow-hidden  bg-gradient-to-tr from-primary/10 to-primary/8">
        <div className="max-w-7xl mx-auto container mx-auto relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <Badge variant="secondary" className="mb-6 bg-primary/10 text-primary border-primary/20">
                AI-Powered Verification Platform
              </Badge>
              <h2 className="text-5xl md:text-6xl font-bold font-space-grotesk text-foreground mb-6 leading-tight">
                Verify employee status
                <span className="text-primary block">automatically</span>
              </h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-lg font-dm-sans leading-relaxed">
                Support small businesses with simple employee verification, powerful integrations, and real-time
                monitoring tools.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <a href="/auth/register">
                <Button size="lg" className="text-lg px-8 w-78">
                    Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                  </a>
                {/* <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent" asChild>
                  <a href="/demo">View Demo</a>
                </Button> */}
              </div>
              <div className="flex items-center gap-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span>Real-time verification</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full" />
                  <span>AI-powered insights</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-8 text-white shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-primary-foreground/80 text-sm">Employee Status</p>
                    <p className="text-2xl font-bold">Verified ✓</p>
                  </div>
                  <Shield className="h-8 w-8 text-primary-foreground/80" />
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-primary-foreground/80">Current Jobs</span>
                    <span className="font-semibold">1 Active</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-primary-foreground/80">Timezone Overlap</span>
                    <span className="font-semibold">0% Risk</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-primary-foreground/80">AI Risk Score</span>
                    <span className="font-semibold text-green-300">Low</span>
                  </div>
                </div>
                <Button className="w-full mt-6 bg-white/20 hover:bg-white/30 text-white border-white/30">
                  View Full Report
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-muted/30">
        <div className="container max-w-7xl mx-auto mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">5k+</div>
              <div className="text-muted-foreground">Employees verified</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">99.9%</div>
              <div className="text-muted-foreground">Accuracy rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <div className="text-muted-foreground">Real-time monitoring</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="container max-w-7xl mx-auto mx-auto">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">
              Features
            </Badge>
            <h3 className="text-4xl md:text-5xl font-bold font-space-grotesk text-foreground mb-6">
              Experience that grows with your scale
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-dm-sans">
              Designed for financial operating system that works for your business and streamlines cash flow.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-space-grotesk">Real-time verification</CardTitle>
                <CardDescription className="font-dm-sans">
                  Instant verification of employee status with timezone overlap detection.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Globe className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-space-grotesk">Multi-timezone support</CardTitle>
                <CardDescription className="font-dm-sans">
                  Advanced timezone analysis to detect employment overlaps globally.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-space-grotesk">Unmatched security</CardTitle>
                <CardDescription className="font-dm-sans">
                  Bank-level security with API access and comprehensive audit logs.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container max-w-7xl mx-auto mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-6 bg-white/20 text-white border-white/30">
                Why they prefer Rateme.ng
              </Badge>
              <h3 className="text-4xl font-bold font-space-grotesk mb-6">Instant verification at any time</h3>
              <p className="text-lg text-primary-foreground/80 mb-8">
                Join thousands of companies already using Rateme.ng to ensure workforce integrity and reduce hiring
                risks.
              </p>
              <div className="flex items-center gap-4">
                <Button variant="outline" size="lg">
                  Get Started Today
                </Button>
                <Button variant="ghost" size="lg" className="text-white hover:bg-white/10">
                  Learn More →
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">3k+</div>
                <div className="text-primary-foreground/80">Businesses already running on Rateme.ng</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">180K</div>
                <div className="text-primary-foreground/80">In annual revenue</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">10+</div>
                <div className="text-primary-foreground/80">Months of runway</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">24%</div>
                <div className="text-primary-foreground/80">Revenue business</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <PricingSection /> */}

      {/* Features Grid */}
      <section className="py-20 px-4 bg-muted/30" id="features-section">
        <div className="container max-w-7xl mx-auto mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold font-space-grotesk text-foreground mb-4">
              Complete Verification Solution
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-dm-sans">
              Everything you need to manage employee verification, from onboarding to AI-powered insights.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <Users className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="font-space-grotesk">Multi-Role Platform</CardTitle>
                <CardDescription className="font-dm-sans">
                  Separate dashboards for employers, employees, and administrators with role-based access control.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Employer verification tools
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Employee onboarding
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Admin configuration
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <Shield className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="font-space-grotesk">Real-Time Verification</CardTitle>
                <CardDescription className="font-dm-sans">
                  Instant verification of employee status with timezone overlap detection and alerts.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Employment status checks
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Timezone overlap analysis
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Multi-channel alerts
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <CreditCard className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="font-space-grotesk">Flexible Pricing</CardTitle>
                <CardDescription className="font-dm-sans">
                  Credit-based system with subscription options and transparent pricing for all features.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Pay-per-verification
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Subscription plans
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Wallet management
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow md:col-span-2 lg:col-span-1">
              <CardHeader>
                <Brain className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="font-space-grotesk">AI-Powered Insights</CardTitle>
                <CardDescription className="font-dm-sans">
                  GPT-5 integration provides risk assessment and actionable recommendations.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Risk scoring
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Attention analysis
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Action suggestions
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow md:col-span-2">
              <CardHeader>
                <CardTitle className="font-space-grotesk">Enterprise Security</CardTitle>
                <CardDescription className="font-dm-sans">
                  Bank-level security with API access, audit logs, and comprehensive access controls.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-4">
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-primary mr-2" />
                      API key authentication
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-primary mr-2" />
                      JWT-based sessions
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-primary mr-2" />
                      Input validation
                    </li>
                  </ul>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-primary mr-2" />
                      Audit logging
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-primary mr-2" />
                      Role-based access
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-primary mr-2" />
                      Fraud detection
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <CTASection />

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-12 px-4">
        <div className="container max-w-7xl mx-auto mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Shield className="h-6 w-6 text-primary" />
                <span className="text-lg font-bold font-space-grotesk">Rateme.ng</span>
              </div>
              <p className="text-sm text-muted-foreground font-dm-sans">
                Professional employee verification platform with AI-powered insights.
              </p>
            </div>
            <div>
              <h4 className="font-semibold font-space-grotesk mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="/features" className="hover:text-foreground transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="/pricing" className="hover:text-foreground transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="/api" className="hover:text-foreground transition-colors">
                    API
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold font-space-grotesk mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="/about" className="hover:text-foreground transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="/contact" className="hover:text-foreground transition-colors">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="/support" className="hover:text-foreground transition-colors">
                    Support
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold font-space-grotesk mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="/privacy" className="hover:text-foreground transition-colors">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="/terms" className="hover:text-foreground transition-colors">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="/security" className="hover:text-foreground transition-colors">
                    Security
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Rateme.ng. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
