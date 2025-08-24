import { Field } from "formik"
import { Input } from "~/ui/atom/input"
import { Label } from "~/ui/atom/label"
import { Button } from "~/ui/atom/button"
import { router } from "@inertiajs/react"

interface Props {
  authMethod: string
  touched: any
  errors: any
  onBack: () => void
  onNext: () => void
}

export function RegisterStep2({ authMethod, touched, errors, onBack, onNext }: Props) {

  return (
    <div className="space-y-4">
      {authMethod === "email" && (
        <>
          <div>
            <Label htmlFor="fullName">Full name (firstname lastname)</Label>
            <Field name="fullName">
              {({ field }: any) => (
                <div>
                  <Input
                    {...field}
                    id="fullName"
                    type="text"
                    placeholder="eg. Umola Dan"
                    aria-invalid={!!(touched.fullName && errors.fullName)}
                  />
                  {touched.fullName && errors.fullName && (
                    <div className="text-destructive text-xs mt-1">{errors.email}</div>
                  )}
                </div>
              )}
            </Field>
          </div>
          <div>
            <Label htmlFor="email">Email Address</Label>
            <Field name="email">
              {({ field }: any) => (
                <div>
                  <Input
                    {...field}
                    id="email"
                    type="email"
                    placeholder="you@company.com"
                    aria-invalid={!!(touched.email && errors.email)}
                  />
                  {touched.email && errors.email && (
                    <div className="text-destructive text-xs mt-1">{errors.email}</div>
                  )}
                </div>
              )}
            </Field>
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Field name="password">
              {({ field }: any) => (
                <div>
                  <Input
                    {...field}
                    id="password"
                    type="password"
                    placeholder="Create a strong password"
                    aria-invalid={!!(touched.password && errors.password)}
                  />
                  {touched.password && errors.password && (
                    <div className="text-destructive text-xs mt-1">{errors.password}</div>
                  )}
                </div>
              )}
            </Field>
          </div>
          <div>
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <Field name="confirmPassword">
              {({ field }: any) => (
                <div>
                  <Input
                    {...field}
                    id="confirmPassword"
                    type="password"
                    placeholder="Confirm your password"
                    aria-invalid={!!(touched.confirmPassword && errors.confirmPassword)}
                  />
                  {touched.confirmPassword && errors.confirmPassword && (
                    <div className="text-destructive text-xs mt-1">{errors.confirmPassword}</div>
                  )}
                </div>
              )}
            </Field>
          </div>
        </>
      )}
      {authMethod === "phone" && (
        <div>
          <Label htmlFor="phone">Phone Number</Label>
          <Field name="phone">
            {({ field }: any) => (
              <div>
                <Input
                  {...field}
                  id="phone"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  aria-invalid={!!(touched.phone && errors.phone)}
                />
                {touched.phone && errors.phone && (
                  <div className="text-destructive text-xs mt-1">{errors.phone}</div>
                )}
              </div>
            )}
          </Field>
        </div>
      )}
      <div className="flex space-x-3">
        <Button type="button" variant="ghost" onClick={onBack} className="flex-1 bg-transparent">
          Back
        </Button>
        <Button type="button" disabled={errors?.email || errors?.password || errors?.confirmPassword} onClick={onNext} variant={'secondary'} className="flex-1">
          Continue
        </Button>
      </div>
    </div>
  )
}
