import * as Yup from "yup"

export const registerValidationSchema = Yup.object({
  companyName: Yup.string().required("Company name is required"),
  fullName: Yup.string().required("Full name is required"),
  employmentType: Yup.string().required("Employment type is required"),
  email: Yup.string()
    .email("Invalid email address")
    .test(
      "no-public-email",
      "Public email addresses (e.g. gmail.com, yahoo.com, outlook.com) are not allowed",
      (value) => {
        if (!value) return true
        const publicDomains = [
          "gmail.com",
          "yahoo.com",
          "outlook.com",
          "hotmail.com",
          "aol.com",
          "icloud.com",
          "mail.com",
          "gmx.com",
          "protonmail.com",
          "zoho.com",
          "yandex.com",
          "mail.ru",
        ]
        const domain = value.split("@")[1]?.toLowerCase() || ""
        return !publicDomains.some((d) => domain.endsWith(d))
      }
    ),
  phone: Yup.string().when("authMethod", {
    is: "phone",
    then: (schema) => schema.required("Phone number is required"),
    otherwise: (schema) => schema,
  }),
  password: Yup.string().min(8, "Password must be at least 8 characters")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@#$@.\-!%*?&]{8,}$/, "Password must contain at least one uppercase letter, one lowercase letter, and one number")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Confirm your password"),
  timezones: Yup.array().of(Yup.string()).min(1, "Select at least one timezone"),
  detectionDuration: Yup.string().required("Detection duration is required"),
  acceptTerms: Yup.boolean().oneOf([true], "You must accept the terms"),
})
