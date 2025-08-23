import { Field } from "formik"
import { Input } from "~/ui/atom/input"
import { Label } from "~/ui/atom/label"
import { Button } from "~/ui/atom/button"
import { Building, User } from "lucide-react"
import { toast } from "sonner"

interface Props {
  role: string
  setFieldValue: (field: string, value: any) => void
  authMethod: string
  setAuthMethod: (method: string) => void
  methods: any[]
  onNext: () => void
}

export function RegisterStep1({ role, setFieldValue, authMethod, setAuthMethod, methods, onNext }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <Label htmlFor="companyName">Company Name</Label>
        <Field name="companyName">
          {({ field }: any) => (
            <Input
              {...field}
              id="companyName"
              placeholder="Your Company Inc."
            />
          )}
        </Field>
      </div>
      <div>
        <Label className="text-base font-medium font-space-grotesk mb-4 block">Employment Role</Label>
        <div className="grid grid-cols-2 gap-3">
          <Button
            type="button"
            variant={role === "fulltime" ? "background" : "outline"}
            className="h-20 flex-col space-y-2"
            onClick={() => setFieldValue("employmentType", "fulltime")}
          >
            <Building className="h-6 w-6" />
            <span>Full-time</span>
          </Button>
          <Button
            type="button"
            variant={role === "parttime" ? "background" : "outline"}
            className="h-20 flex-col space-y-2"
            onClick={() => setFieldValue("employmentType", "parttime")}
          >
            <User className="h-6 w-6" />
            <span>Part-time</span>
          </Button>
        </div>
      </div>
      <div>
        <Label className="text-base font-medium font-space-grotesk mb-4 block">Authentication Method</Label>
        <div className="space-y-3">
          {methods.map((method) => (
            <Button
              key={method.name}
              type="button"
              variant={authMethod === method.name ? "background" : "outline"}
              className="w-full justify-start space-x-3"
              onClick={method.enabled ? () => setAuthMethod(method.name as any) : () => toast.success(`${method.name} is coming soon`)}
            >
              {method.icon}
              {method.label}
            </Button>
          ))}
        </div>
      </div>
      <Button type="button" onClick={onNext} variant={'secondary'} className="w-full" disabled={!role}>
        Continue
      </Button>
    </div>
  )
}
