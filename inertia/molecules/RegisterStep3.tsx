import { Field } from "formik"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/ui/atom/select"
import { Checkbox } from "~/ui/atom/checkbox"
import { Label } from "~/ui/atom/label"
import { Button } from "~/ui/atom/button"
import { availableTimezones } from "~/stores/timezones"

interface Props {
  role: string
  values: any
  setFieldValue: (field: string, value: any) => void
  touched: any
  errors: any
  isValidForm?: boolean
  isSubmitting?: boolean
  onBack: () => void
}

export function RegisterStep3({ role, values, setFieldValue, touched, errors, onBack, isValidForm }: Props) {
  const handleTimezoneToggle = (timezone: string) => {
    const tzs = values.timezones.includes(timezone)
      ? values.timezones.filter((tz: string) => tz !== timezone)
      : [...values.timezones, timezone]
    setFieldValue("timezones", tzs)
  }
  return (
    <div className="space-y-6">
      {!role && (
        <div>
          <Label>Employment Type</Label>
          <Field name="employmentType">
            {({ field }: any) => (
              <Select
                value={field.value}
                onValueChange={(value) => setFieldValue("employmentType", value)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select employment type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="full-time">Full-time</SelectItem>
                  <SelectItem value="part-time">Part-time</SelectItem>
                  <SelectItem value="contract">Contract</SelectItem>
                  <SelectItem value="freelance">Freelance</SelectItem>
                </SelectContent>
              </Select>
            )}
          </Field>
        </div>
      )}
      <div>
        <Label className="text-base font-medium font-space-grotesk mb-3 block">
          Time Zones <span className="text-sm text-muted-foreground">(2 free, additional cost credits)</span>
        </Label>
        <Field name="timezones">
          {() => (
            <div>
              <div className="grid grid-cols-2 gap-2 max-h-60 overflow-y-auto">
                {availableTimezones.map((tz) => (
                  <div key={tz.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={tz.value}
                      checked={values.timezones.includes(tz.value)}
                      onCheckedChange={() => handleTimezoneToggle(tz.value)}
                    />
                    <Label htmlFor={tz.value} className="text-sm">
                      {tz.label}
                    </Label>
                  </div>
                ))}
              </div>
              {touched.timezones && errors.timezones && (
                <div className="text-destructive text-xs mt-1">{errors.timezones as string}</div>
              )}
            </div>
          )}
        </Field>
        {values.timezones.length > 2 && (
          <p className="text-sm text-muted-foreground mt-2">
            Additional {values.timezones.length - 2} timezone(s) will require credits
          </p>
        )}
      </div>
      {!role && (
        <div>
          <Label>Detection Duration</Label>
          <Field name="detectionDuration">
            {({ field }: any) => (
              <Select
                value={field.value}
                onValueChange={(value) => setFieldValue("detectionDuration", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 month</SelectItem>
                  <SelectItem value="2">2 months</SelectItem>
                  <SelectItem value="3">3 months</SelectItem>
                  <SelectItem value="6">6 months</SelectItem>
                </SelectContent>
              </Select>
            )}
          </Field>
          <p className="text-sm text-muted-foreground mt-1">How long to detect new job starts</p>
        </div>
      )}
      <div className="flex items-center space-x-2">
        <Field name="acceptTerms">
          {({ field }: any) => (
            <Checkbox
              id="terms"
              checked={field.value}
              onCheckedChange={(checked) => setFieldValue("acceptTerms", checked as boolean)}
            />
          )}
        </Field>
        <Label htmlFor="terms" className="text-sm">
          I agree to the <a href="/terms" className="text-primary hover:underline">Terms of Service</a> and <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a>
        </Label>
      </div>
      <div className="flex space-x-3">
        <Button type="button" variant="outline" onClick={onBack} className="flex-1 bg-transparent">
          Back
        </Button>
        <Button type="submit" className="flex-1" variant={'secondary'} disabled={!values.acceptTerms || !isValidForm}>
          Create Account
        </Button>
      </div>
    </div>
  )
}
