"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/ui/atom/card"
import { Button } from "~/ui/atom/button"
import { Input } from "~/ui/atom/input"
import { Label } from "~/ui/atom/label"
import { Badge } from "~/ui/atom/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/ui/atom/tabs"
import { CreditCard, Plus, ArrowUpRight, ArrowDownRight, DollarSign, Wallet, History } from "lucide-react"
import { DashboardLayout } from "~/ui/components/dashboard-layout"
import { $http } from "#inertia/services/http"
import { DateTime } from "luxon"

const types: any = {
  purchase: "Credit purchase",
verification: "Employee verification",
timezone: "Additional timezone",
}
export default function WalletPage(props: Record<string, any>) {
  console.log(props);
  
  const [topUpAmount, setTopUpAmount] = useState("")
  const [amountToPay, setAmountToPay] = useState({ price: 0, type: "", id: '' })

  const transactions = props.transactions?.map((tr: any) => ({
    ...tr,
    description: types?.[tr.type] || tr.description || tr.type,
  }))

  const pricingPlans = props.packages

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
    }).format(amount / 100)
  }
  const walletBalance = new Intl.NumberFormat("en-NG").format(props.stats.walletBalance)
  const walletBalanceUseFor = new Intl.NumberFormat("en-NG").format(props.stats.walletBalance/2)
  const totalCredits = new Intl.NumberFormat("en-NG").format(props.stats.totalCredits)
  const totalVerifiedCredits = new Intl.NumberFormat("en-NG").format(props.stats.totalCredits - props.stats.walletBalance)

  const handleAddCredits = (plan?: any, type?: 'package' | 'subscription') => {
    let payload
    if (plan && type) {
      payload = ({ price: plan.price, type, id: plan.id })
    } else if (topUpAmount && !type) {
      payload = ({ price: Number(topUpAmount) * 100, type: 'credit', id: '' })
    }
    if(payload){
      setAmountToPay(payload)
      handlePayStack(payload)
    }
  }

  const handlePayStack = (payload: any) => {
    // PayStack Inline payment integration
    const paystackKey = props.paystackPublicKey;
    if (!paystackKey) {
      alert("PayStack public key not found.");
      return;
    }
    // Dynamically load Paystack script if not present
    if (!window.PaystackPop) {
      const script = document.createElement("script");
      script.src = "https://js.paystack.co/v1/inline.js";
      script.async = true;
      script.onload = () => handlePayStack(payload);
      document.body.appendChild(script);
      return;
    }
    const handler = window.PaystackPop.setup({
      key: paystackKey,
      email: props?.user?.email,
      amount: payload.price, // Paystack expects kobo
      currency: "NGN",
      ref: `EV-${Date.now()}-${Math.floor(Math.random()*100000)}`,
      metadata: {
        company: props?.user?.company?.name,
        companyId: props?.user?.company?.id,
        plan_id: payload.id,
        type: payload.type,
        custom_fields: [
          { display_name: "Type", variable_name: "type", value: payload.type },
          { display_name: "Plan ID", variable_name: "plan_id", value: payload.id },
          { display_name: "Company ID", variable_name: "company_id", value: props?.user?.company?.id },
        ],
      },
      callback: function(response: any) {
        console.log(response);

        // Payment successful, you may want to verify on backend
        // send reference to backend and reload if success
        $http.post("/wallet/verify", { reference: response.reference })
          .then(() => {
        alert("Payment complete! Reference: " + response.reference);
            // window.location.reload();
          })
          .catch((error) => {
            console.error("Payment verification failed:", error);
          });
      },
      onClose: function() {
        // Payment modal closed
        // Optionally notify user
      },
    });
    handler.openIframe();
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
              <p className="text-xs text-muted-foreground">Sufficient for {walletBalanceUseFor} verifications</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Verified Credit</CardTitle>
              <ArrowDownRight className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalVerifiedCredits}</div>
              <p className="text-xs text-muted-foreground">Credits used for verifications</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalCredits}</div>
              <p className="text-xs text-muted-foreground">Lifetime credit purchases</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="purchase" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="purchase">Purchase Credits</TabsTrigger>
            <TabsTrigger value="history">Transaction History</TabsTrigger>
            {/* <TabsTrigger value="plans">Subscription Plans</TabsTrigger> */}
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
                            <Button onClick={() => handleAddCredits(plan,'package')} size="sm">Purchase</Button>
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
                    <CardDescription>Purchase any amount of credits (₦{props.pricePerCredit} = 1 credit)</CardDescription>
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
                        <p className="text-sm text-muted-foreground mt-1">You will receive {Number(topUpAmount)/props.pricePerCredit} credits</p>
                      )}
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-medium">Payment Method</h4>
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full justify-start bg-transparent">
                          <CreditCard className="h-4 w-4 mr-2" />
                          Credit/Debit Card
                        </Button>
                        {/* <Button variant="outline" className="w-full justify-start bg-transparent">
                          <DollarSign className="h-4 w-4 mr-2" />
                          Bank Transfer
                        </Button> */}
                      </div>
                    </div>

                    <Button className="w-full" onClick={handleAddCredits} disabled={!topUpAmount}>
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
                            transaction.type === "purchase" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                          }`}
                        >
                          {transaction.type === "purchase" ? (
                            <ArrowUpRight className="h-4 w-4" />
                          ) : (
                            <ArrowDownRight className="h-4 w-4" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium">{transaction.description}</p>
                          <p className="text-sm text-muted-foreground">{DateTime.fromISO(transaction.createdAt).toLocaleString(DateTime.DATETIME_MED)}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p
                          className={`font-medium ${transaction.type === "purchase" ? "text-green-600" : "text-red-600"}`}
                        >
                          {transaction.type === "purchase" ? "+" : "-"}
                          {transaction.credit} credits
                        </p>
                        <Badge variant={transaction.type === "purchase" ? "secondary" : "default"}>
                          {transaction.status || transaction.type} 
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
