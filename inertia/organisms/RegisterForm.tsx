import { useState } from "react"
import { Formik, Form } from "formik"
import { registerValidationSchema } from "~/validation/registerValidation"
import { RegisterStep1 } from "~/molecules/RegisterStep1"
import { RegisterStep2 } from "~/molecules/RegisterStep2"
import { RegisterStep3 } from "~/molecules/RegisterStep3"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "~/ui/atom/card"
import { Badge } from "~/ui/atom/badge"
import { toast } from "sonner"
import { Mail, Phone, Key } from "lucide-react"

const initialValues = {
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    companyName: "",
    employmentType: "",
    timezones: [] as string[],
    detectionDuration: "2",
    acceptTerms: false,
}


const methods = [
    {
        icon: <Mail className="h-5 w-5" />,
        label: <span>Email & Password</span>, 
        name: "email",
        enabled: true
    },
    {
        icon: <Phone className="h-5 w-5" />,
        label: <span>Phone & OTP</span>,
        name: "Phone & OTP"
    },
    {
        icon: <Key className="h-5 w-5" />,
        label: <span>API Pass</span>, 
        name: "API Pass",
    },

]

export function RegisterForm() {
    const [step, setStep] = useState(1)
    const [authMethod, setAuthMethod] = useState<"email" | "phone" | "api">("email")

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={registerValidationSchema}
            onSubmit={(values) => {
                console.log(values)
                toast.success("Registration submitted! (Demo)")
            }}
        >
            {({ values, setFieldValue, touched, errors, isValid, isSubmitting }) => (
                <Form>
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle className="font-space-grotesk">Register</CardTitle>
                                <Badge variant="secondary">Step {step} of 3</Badge>
                            </div>
                            <CardDescription className="font-dm-sans">
                                {step === 1 && "Select your company and role"}
                                {step === 2 && "Enter your login details"}
                                {step === 3 && "Set your preferences"}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {step === 1 && (
                                <RegisterStep1
                                    role={values.employmentType}
                                    setFieldValue={setFieldValue}
                                    authMethod={authMethod}
                                    setAuthMethod={setAuthMethod}
                                    methods={methods}
                                    onNext={() => setStep(2)}
                                />
                            )}
                            {step === 2 && (
                                <RegisterStep2
                                    authMethod={authMethod}
                                    touched={touched}
                                    errors={errors}
                                    onBack={() => setStep(1)}
                                    onNext={() => setStep(3)}
                                />
                            )}
                            {step === 3 && (
                                <RegisterStep3
                                    role={values.employmentType}
                                    values={values}
                                    setFieldValue={setFieldValue}
                                    touched={touched}
                                    errors={errors}
                                    onBack={() => setStep(2)}
                                    isValidForm={isValid}
                                    isSubmitting={isSubmitting}
                                />
                            )}
                        </CardContent>
                    </Card>
                </Form>
            )}
        </Formik>
    )
}
