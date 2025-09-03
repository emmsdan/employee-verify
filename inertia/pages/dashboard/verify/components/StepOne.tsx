import * as yup from 'yup';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/ui/atom/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "~/ui/atom/tabs";
import { Button } from "~/ui/atom/button";
import { Input } from "~/ui/atom/input";
import { Label } from "~/ui/atom/label";
import { Badge } from "~/ui/atom/badge";
import { Textarea } from "~/ui/atom/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/ui/atom/select";
import { User, ArrowRight, CreditCard } from "lucide-react";
import nationalIdTypes from "#inertia/stores/nationalIdTypes";
import parseCSV from "#inertia/utils/parseCsv";
import string from '@adonisjs/core/helpers/string';
import React, { useRef, useState } from "react";

export default function StepOne({
  user,
  tab,
  setTab,
  verificationData,
  setVerificationData,
  bulkRows,
  setBulkRows,
  bulkInvalidRows,
  setBulkInvalidRows,
  setStep
}: any) {
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Bulk CSV validation schema
  const bulkSchema = yup.object({
    firstName: yup.string().required(),
    lastName: yup.string().required(),
    nationalIdType: yup.string().required(),
    nationalId: yup.string().required(),
    employeeEmail: yup.string().email().nullable(),
    employeeId: yup.string().nullable(),
    notes: yup.string().nullable(),
  });

  // Handle file input change
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    handleFile(file);
  };

  // Drag and drop handlers
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };
  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    handleFile(file);
  };

  // Parse and validate CSV
  const handleFile = async (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (event) => {
      const text = event.target?.result as string;
      if (text) {
        const parsed = parseCSV(text);
        const valid: any[] = [];
        const invalid: any[] = [];
        let index = 0;
        for (const row of parsed) {
          row.index = index;
          // convert object keys to camelCase
          const formattedRow = Object.fromEntries(
            Object.entries(row).map(([k, v]) => [string.camelCase(k), v])
          );
          try {
            await bulkSchema.validate(formattedRow, { abortEarly: false });
            valid.push(formattedRow);
          } catch (err: any) {
            invalid.push({ ...formattedRow, errors: err.errors });
          }
        }
        setBulkRows(valid);
        setBulkInvalidRows(invalid);
      }
    };
    reader.readAsText(file);
  };

  const PriceNotice = ({ quantity = 1 }: { quantity?: number }) => (
    <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
      <div className="flex items-center space-x-3">
        <CreditCard className="h-5 w-5 text-primary" />
        <div>
          <p className="font-medium">Verification Cost </p>
          <p className="text-sm text-muted-foreground">({quantity * 2}) credit will be deducted</p>
        </div>
      </div>
      <Badge variant="secondary">{user.wallet.balance} credits remaining</Badge>
    </div>
  );

  return (
    <Tabs defaultValue={tab} onValueChange={v => setTab(v as 'individual' | 'bulk')} className="space-y-6">
      <TabsList className="grid w-full grid-cols-2 mb-6">
        <TabsTrigger value="individual">Individual</TabsTrigger>
        <TabsTrigger value="bulk">Bulk Upload</TabsTrigger>
      </TabsList>
      <TabsContent value="individual">
        <Formik
          initialValues={verificationData}
          validationSchema={yup.object({
            firstName: yup.string().required('First name is required'),
            lastName: yup.string().required('Last name is required'),
            nationalIdType: yup.string().required('National ID type is required'),
            nationalId: yup.string().required('National ID is required'),
            employeeEmail: yup.string().email('Invalid email').nullable(),
            employeeId: yup.string().nullable(),
            notes: yup.string().nullable(),
          })}
          onSubmit={values => {
            setVerificationData(values);
            // Always add the form as a single row to bulkRows
            setBulkRows([{ ...values }]);
            setStep(2);
          }}
        >
          {({ isValid, dirty }) => (
            <Form>
              <Card>
                <CardHeader>
                  <CardTitle className="font-space-grotesk flex items-center">
                    <User className="h-5 w-5 mr-2" />
                    Employee Information
                  </CardTitle>
                  <CardDescription>Enter the employee's details for comprehensive verification</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="firstName">First Name *</Label>
                      <Field as={Input} id="firstName" name="firstName" placeholder="John" />
                      <ErrorMessage name="firstName" component="div" className="text-destructive text-xs" />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Field as={Input} id="lastName" name="lastName" placeholder="Doe" />
                      <ErrorMessage name="lastName" component="div" className="text-destructive text-xs" />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="nationalIdType">National ID Type *</Label>
                      <Field name="nationalIdType">
                        {({ field, form }: any) => (
                          <Select
                            value={field.value}
                            onValueChange={value => form.setFieldValue('nationalIdType', value)}
                          >
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Select ID type" />
                            </SelectTrigger>
                            <SelectContent>
                              {nationalIdTypes.map((type: any) => (
                                <SelectItem key={type.value} value={type.value}>
                                  {type.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                      </Field>
                      <ErrorMessage name="nationalIdType" component="div" className="text-destructive text-xs" />
                    </div>
                    <div>
                      <Label htmlFor="nationalId">National ID Number *</Label>
                      <Field as={Input} id="nationalId" name="nationalId" placeholder="Enter ID number" />
                      <ErrorMessage name="nationalId" component="div" className="text-destructive text-xs" />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="employeeEmail">Employee Email</Label>
                      <Field as={Input} id="employeeEmail" name="employeeEmail" type="email" placeholder="employee@company.com" />
                      <ErrorMessage name="employeeEmail" component="div" className="text-destructive text-xs" />
                      <p className="text-sm text-muted-foreground mt-1">Optional: Employee's work email</p>
                    </div>
                    <div>
                      <Label htmlFor="employeeId">Employee ID (Optional)</Label>
                      <Field as={Input} id="employeeId" name="employeeId" placeholder="EMP-12345" />
                      <ErrorMessage name="employeeId" component="div" className="text-destructive text-xs" />
                      <p className="text-sm text-muted-foreground mt-1">Internal employee identifier</p>
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="notes">Verification Notes (Optional)</Label>
                    <Field as={Textarea} id="notes" name="notes" placeholder="Add any additional context or notes for this verification..." />
                    <ErrorMessage name="notes" component="div" className="text-destructive text-xs" />
                  </div>
                  <PriceNotice />
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={!(isValid && dirty)}
                  >
                    Start Verification
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </Form>
          )}
        </Formik>
      </TabsContent>
      <TabsContent value="bulk">
        <Card>
          <CardHeader>
            <CardTitle className="font-space-grotesk flex items-center">
              <User className="h-5 w-5 mr-2" />
              Bulk Employee Verification
            </CardTitle>
            <CardDescription>Upload a CSV file to verify multiple employees at once</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div
              className={`border-2 border-dashed border-border rounded-lg p-8 text-center transition-colors ${dragActive ? 'bg-muted/30 border-primary' : ''}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              style={{ cursor: 'pointer' }}
            >
              <input
                type="file"
                accept=".csv"
                ref={fileInputRef}
                style={{ display: 'none' }}
                onChange={handleFileChange}
              />
              <div className="text-lg font-semibold mb-2">Upload CSV File</div>
              <p className="text-muted-foreground mb-4">Drag and drop your CSV file here, or click to browse</p>
              <Button variant="outline" type="button">
                Choose File
              </Button>
            </div>
            {bulkInvalidRows.length > 0 && (
              <div className="mt-8">
                <div className="flex items-center gap-2 text-destructive">
                  <span className="font-semibold">Some rows could not be added:</span>
                </div>
                <ul className="mt-2 space-y-2">
                  {bulkInvalidRows.map((row: any, idx: number) => (
                    <li key={row.id || idx} className="bg-destructive/10 border border-destructive rounded p-3">
                      <div className="font-mono text-xs text-destructive">
                        {Object.entries(row).filter(([k]) => k !== 'errors').map(([k, v]) => `${k}: ${v}`).join(', ')}
                      </div>
                      <ul className="text-xs text-destructive mt-1 list-disc ml-4">
                        {row.errors?.map((err: string, i: number) => (
                          <li key={i}>{err}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {bulkRows.length > 0 ? (
              <div className="mt-8">
                <div className="font-semibold mb-2">Ready for Verification ({bulkRows.length} employees):</div>
                <ul className="space-y-1 text-sm">
                  {bulkRows.map((row: any, idx: number) => (
                    <li key={row.id || idx} className="bg-muted/30 rounded p-2">
                      {row.firstName} {row.lastName} ({row.nationalIdType?.toUpperCase()} - {row.nationalId})
                    </li>
                  ))}
                </ul>
                <PriceNotice quantity={bulkRows.length} />
                <div className="flex justify-end mt-4">
                  <Button
                    onClick={() => setStep(2)}
                    className="w-full mt-4"
                  >
                    Start Bulk Verification
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <PriceNotice />
                <div className="flex justify-end mt-4">
                  <Button
                    variant="outline"
                    onClick={() => {
                      const csvContent =
                        "First Name,Last Name,National Id Type,National Id,Employee Email,Employee Id,Notes\nJohn,Doe,ssn,123456789,john.doe@company.com,EMP-001,Test note";
                      const blob = new Blob([csvContent], { type: "text/csv" });
                      const url = window.URL.createObjectURL(blob);
                      const a = document.createElement("a");
                      a.href = url;
                      a.download = "employee_verification_template.csv";
                      a.click();
                      window.URL.revokeObjectURL(url);
                    }}
                  >
                    Download CSV Template
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
