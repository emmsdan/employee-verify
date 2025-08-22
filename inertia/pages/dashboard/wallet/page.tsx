"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/ui/components/ui/card"
import { Button } from "~/ui/components/ui/button"
import { Input } from "~/ui/components/ui/input"
import { Label } from "~/ui/components/ui/label"
import { Badge } from "~/ui/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/ui/components/ui/tabs"
import { CreditCard, Plus, ArrowUpRight, ArrowDownRight, DollarSign, Wallet, History } from "lucide-react"
import { DashboardLayout } from "~/ui/components/dashboard-layout"

export default function WalletPage() {
  const [topUpAmount, setTopUpAmount] = useState("")

  const walletBalance = 89
  const transactions = [
    { id: 1, type: "credit", amount: 100, description: "Credit purchase", date: "2024-01-15", status: "completed" },
    { id: 2, type: "debit", amount: 1, description: "Employee verification", date: "2024-01-15", status: "completed" },
    { id: 3, type: "debit", amount: 2, description: "Additional timezone", date: "2024-01-14", status: "completed" },
    { id: 4, type: "credit", amount: 50, description: "Credit purchase", date: "2024-01-14", status: "completed" },
    { id: 5, type: "debit", amount: 1, description: "Employee verification", date: "2024-01-13", status: "completed" },
  ]

  const pricingPlans = [
    {
      name: "Starter Pack",
      credits: 25,
      price: 2500, // in kobo (₦25)
      popular: false,
    },
    {
      name: "Professional Pack",
      credits: 100,
      price: 9000, // in kobo (₦90)
      popular: true,
      savings: "10% savings",
    },
    {
      name: "Enterprise Pack",
      credits: 500,
      price: 40000, // in kobo (₦400)
      popular: false,
      savings: "20% savings",
    },
  ]

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
    }).format(amount / 100)
  }

  return (
    <DashboardLayout userRole="employer">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold font-space-grotesk text-foreground">Wallet & Credits</h1>
          <p className="text-muted-foreground font-dm-sans">Manage your credits and view transaction history</p>
        </div>

        {/* Wallet Overview */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Available Credits</CardTitle>
              <Wallet className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{walletBalance}</div>
              <p className="text-xs text-muted-foreground">Sufficient for {walletBalance} verifications</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Month</CardTitle>
              <ArrowDownRight className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">Credits used for verifications</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₦1,200</div>
              <p className="text-xs text-muted-foreground">Lifetime credit purchases</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="purchase" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="purchase">Purchase Credits</TabsTrigger>
            <TabsTrigger value="history">Transaction History</TabsTrigger>
            <TabsTrigger value="plans">Subscription Plans</TabsTrigger>
          </TabsList>

          {/* Purchase Credits */}
          <TabsContent value="purchase" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Credit Packages */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold font-space-grotesk">Credit Packages</h3>
                <div className="space-y-3">
                  {pricingPlans.map((plan, index) => (
                    <Card
                      key={index}
                      className={`cursor-pointer transition-colors hover:bg-muted/50 ${plan.popular ? "ring-2 ring-primary" : ""}`}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="flex items-center space-x-2">
                              <h4 className="font-medium">{plan.name}</h4>
                              {plan.popular && <Badge>Most Popular</Badge>}
                            </div>
                            <p className="text-sm text-muted-foreground">{plan.credits} credits</p>
                            {plan.savings && <p className="text-sm text-green-600 font-medium">{plan.savings}</p>}
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold">{formatCurrency(plan.price)}</p>
                            <Button size="sm">Purchase</Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Custom Amount */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold font-space-grotesk">Custom Amount</h3>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Buy Custom Credits</CardTitle>
                    <CardDescription>Purchase any amount of credits (₦1 = 1 credit)</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="amount">Amount (₦)</Label>
                      <Input
                        id="amount"
                        type="number"
                        placeholder="Enter amount"
                        value={topUpAmount}
                        onChange={(e) => setTopUpAmount(e.target.value)}
                      />
                      {topUpAmount && (
                        <p className="text-sm text-muted-foreground mt-1">You will receive {topUpAmount} credits</p>
                      )}
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-medium">Payment Method</h4>
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full justify-start bg-transparent">
                          <CreditCard className="h-4 w-4 mr-2" />
                          Credit/Debit Card
                        </Button>
                        <Button variant="outline" className="w-full justify-start bg-transparent">
                          <DollarSign className="h-4 w-4 mr-2" />
                          Bank Transfer
                        </Button>
                      </div>
                    </div>

                    <Button className="w-full" disabled={!topUpAmount}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Credits
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Transaction History */}
          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-space-grotesk flex items-center">
                  <History className="h-5 w-5 mr-2" />
                  Transaction History
                </CardTitle>
                <CardDescription>Complete record of all credit transactions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {transactions.map((transaction) => (
                    <div
                      key={transaction.id}
                      className="flex items-center justify-between p-4 border border-border rounded-lg"
                    >
                      <div className="flex items-center space-x-4">
                        <div
                          className={`p-2 rounded-full ${
                            transaction.type === "credit" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                          }`}
                        >
                          {transaction.type === "credit" ? (
                            <ArrowUpRight className="h-4 w-4" />
                          ) : (
                            <ArrowDownRight className="h-4 w-4" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium">{transaction.description}</p>
                          <p className="text-sm text-muted-foreground">{transaction.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p
                          className={`font-medium ${transaction.type === "credit" ? "text-green-600" : "text-red-600"}`}
                        >
                          {transaction.type === "credit" ? "+" : "-"}
                          {transaction.amount} credits
                        </p>
                        <Badge variant={transaction.status === "completed" ? "secondary" : "default"}>
                          {transaction.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Subscription Plans */}
          <TabsContent value="plans" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="font-space-grotesk">Free Plan</CardTitle>
                  <CardDescription>Perfect for trying out the platform</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-2xl font-bold">
                    ₦0<span className="text-sm font-normal">/month</span>
                  </div>
                  <ul className="space-y-2 text-sm">
                    <li>• 2 free timezones</li>
                    <li>• 1 verification per month</li>
                    <li>• Basic alerts (in-app only)</li>
                    <li>• Email support</li>
                  </ul>
                  <Button variant="outline" className="w-full bg-transparent">
                    Current Plan
                  </Button>
                </CardContent>
              </Card>

              <Card className="ring-2 ring-primary">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="font-space-grotesk">Basic Plan</CardTitle>
                    <Badge>Popular</Badge>
                  </div>
                  <CardDescription>Great for small to medium businesses</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-2xl font-bold">
                    ₦5,000<span className="text-sm font-normal">/month</span>
                  </div>
                  <ul className="space-y-2 text-sm">
                    <li>• Up to 5 verifications/month</li>
                    <li>• Email alerts</li>
                    <li>• 2 timezones + buy more with credits</li>
                    <li>• Priority email support</li>
                  </ul>
                  <Button className="w-full">Upgrade to Basic</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="font-space-grotesk">Premium Plan</CardTitle>
                  <CardDescription>For large organizations</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-2xl font-bold">
                    ₦15,000<span className="text-sm font-normal">/month</span>
                  </div>
                  <ul className="space-y-2 text-sm">
                    <li>• Unlimited verifications (credit-based)</li>
                    <li>• Multi-channel alerts (in-app, email, SMS)</li>
                    <li>• Unlimited timezones (credit-based)</li>
                    <li>• Priority support</li>
                    <li>• Advanced AI insights</li>
                  </ul>
                  <Button variant="outline" className="w-full bg-transparent">
                    Upgrade to Premium
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
