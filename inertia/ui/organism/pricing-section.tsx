import { Button } from "~/ui/components/ui/button"
import { Card } from "~/ui/components/ui/card"
import { Badge } from "~/ui/components/ui/badge"

export default function PricingSection(){
    return (

      <section className="py-20 px-4">
        <div className="container max-w-7xl mx-auto mx-auto text-center">
          <Badge variant="outline" className="mb-4">
            Pricing
          </Badge>
          <h3 className="text-4xl font-bold font-space-grotesk mb-6">Ready to level up your verification process?</h3>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            Choose the plan that works best for your business needs.
          </p>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="border-border p-8 text-left">
              <div className="mb-6">
                <h4 className="text-2xl font-bold font-space-grotesk mb-2">Plus</h4>
                <div className="text-3xl font-bold">
                  ₦2.99<span className="text-lg text-muted-foreground">/month</span>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-primary mr-3" />
                  <span>Up to 100 verifications</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-primary mr-3" />
                  <span>Basic timezone analysis</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-primary mr-3" />
                  <span>Email alerts</span>
                </li>
              </ul>
              <Button variant="outline" className="w-full bg-transparent">
                Choose Plan →
              </Button>
            </Card>

            <Card className="border-primary bg-primary/5 p-8 text-left relative">
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary">Most Popular</Badge>
              <div className="mb-6">
                <h4 className="text-2xl font-bold font-space-grotesk mb-2">Premium</h4>
                <div className="text-3xl font-bold">
                  ₦6.99<span className="text-lg text-muted-foreground">/month</span>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-primary mr-3" />
                  <span>Unlimited verifications</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-primary mr-3" />
                  <span>AI-powered insights</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-primary mr-3" />
                  <span>Multi-channel alerts</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-primary mr-3" />
                  <span>API access</span>
                </li>
              </ul>
              <Button className="w-full">Choose Plan →</Button>
            </Card>
          </div>
        </div>
      </section>
    )
}