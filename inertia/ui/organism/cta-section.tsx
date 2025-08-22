import { ArrowRight } from "lucide-react";
import { Button } from "~/ui/components/ui/button"

export default function CTASection(){
    /* CTA Section */
    return (
      <section className="py-20 px-4">
        <div className="container max-w-7xl mx-auto mx-auto text-center">
          <h3 className="text-3xl md:text-4xl font-bold font-space-grotesk text-foreground mb-4">
            Ready to Start Verifying?
          </h3>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto font-dm-sans">
            Join hundreds of companies already using Rateme.ng to ensure workforce integrity.
          </p>
          <Button size="lg" className="text-lg px-8" asChild>
            <a href="/auth/register">
              Get Started Today <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </div>
      </section>
    )
}