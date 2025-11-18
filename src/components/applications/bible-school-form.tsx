'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, FormProvider, useFormContext } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { MultiStepForm } from '@/components/form/multi-step-form';
import { TextInput } from '@/components/form/text-input';
import { TextArea } from '@/components/form/textarea-input';
import { Select } from '@/components/form/select-input';
import { FileUpload } from '@/components/form/file-upload';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/api';
import { useAuth } from '@/hooks/useAuth';
import { Gender, ApplicationType } from '@/types';
import { validateSouthAfricanID } from '@/utils/helpers';
import { Copy, Check } from 'lucide-react';

// Step A: Personal Info Schema
const stepASchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  idNumber: z.string().min(13).max(13).refine(validateSouthAfricanID, {
    message: 'Invalid South African ID number',
  }),
  gender: z.nativeEnum(Gender),
  maritalStatus: z.string().min(1, 'Marital status is required'),
  contactNumber: z.string().min(10, 'Contact number is required'),
  email: z.string().email('Invalid email address'),
  physicalAddress: z.string().min(10, 'Physical address is required'),
  country: z.string().min(2, 'Country is required'),
});

// Step B: Spiritual Background Schema
const stepBSchema = z.object({
  dateAcceptedChrist: z.string().optional(),
  baptized: z.boolean(),
  baptizedDate: z.string().optional(),
  attendLocalChurch: z.boolean(),
  churchName: z.string().optional(),
  denomination: z.string().optional(),
  pastorName: z.string().optional(),
  serveInMinistry: z.boolean(),
  ministryDescription: z.string().optional(),
});

// Step C: Leadership Interests Schema
const stepCSchema = z.object({
  whyJoin: z.string().min(50, 'Please provide at least 50 characters explaining why you want to join'),
  leadershipRoles: z.array(z.object({
    role: z.string(),
    description: z.string(),
  })).default([]),
  previousLeadershipExperience: z.string().optional(),
});

// Step D: Vision & Calling Schema
const stepDSchema = z.object({
  callingStatement: z.string().min(100, 'Please provide at least 100 characters about your calling'),
  leadershipAmbitions: z.string().optional(),
});

// Step E: References & Fees Schema
const stepESchema = z.object({
  refereeName: z.string().min(2, 'Referee name is required'),
  refereeContact: z.string().min(10, 'Referee contact is required'),
  relationship: z.string().min(2, 'Relationship is required'),
  signature: z.string().min(2, 'Signature is required'),
  date: z.string(),
  registrationOption: z.enum(['withACRP', 'withoutACRP']),
  attachments: z.array(z.any()).min(1, 'ID copy and proof of payment are required'),
  paymentReceived: z.boolean().default(false),
});

const fullSchema = stepASchema
  .merge(stepBSchema)
  .merge(stepCSchema)
  .merge(stepDSchema)
  .merge(stepESchema);

type FormData = z.infer<typeof fullSchema>;

const steps = [
  { id: 'personal', title: 'Personal Info', description: 'Your personal information' },
  { id: 'spiritual', title: 'Spiritual Background', description: 'Your faith journey' },
  { id: 'leadership', title: 'Leadership Interests', description: 'Your leadership goals' },
  { id: 'vision', title: 'Vision & Calling', description: 'Your calling and vision' },
  { id: 'references', title: 'References & Fees', description: 'References and payment' },
];

// Bank Details Component
const BANK_DETAILS = {
  accountName: "Ken's Training Institute",
  bankName: 'Standard Bank',
  accountNumber: '1234567890',
  branchCode: '123456',
  branchName: 'Main Branch',
  swiftCode: 'SBZAJJZ',
};

export function BibleSchoolForm() {
  const router = useRouter();
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [draftId, setDraftId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const methods = useForm<FormData>({
    resolver: zodResolver(fullSchema),
    defaultValues: {
      email: user?.email || '',
      baptized: false,
      attendLocalChurch: false,
      serveInMinistry: false,
      leadershipRoles: [],
      attachments: [],
      date: new Date().toISOString().split('T')[0],
      registrationOption: 'withoutACRP',
      paymentReceived: false,
    },
    mode: 'onChange',
  });

  const { handleSubmit, trigger, watch, setValue, getValues } = methods;
  const watchedFields = watch();
  const registrationOption = watch('registrationOption');

  // Auto-save draft
  useEffect(() => {
    const interval = setInterval(async () => {
      if (currentStep > 0) {
        await saveDraft();
      }
    }, 15000);
    return () => clearInterval(interval);
  }, [currentStep, watchedFields]);

  const validateStep = async (step: number) => {
    let fieldsToValidate: (keyof FormData)[] = [];
    if (step === 0) fieldsToValidate = Object.keys(stepASchema.shape) as (keyof FormData)[];
    else if (step === 1) fieldsToValidate = Object.keys(stepBSchema.shape) as (keyof FormData)[];
    else if (step === 2) fieldsToValidate = Object.keys(stepCSchema.shape) as (keyof FormData)[];
    else if (step === 3) fieldsToValidate = Object.keys(stepDSchema.shape) as (keyof FormData)[];
    else if (step === 4) fieldsToValidate = Object.keys(stepESchema.shape) as (keyof FormData)[];
    return await trigger(fieldsToValidate as any);
  };

  const handleStepChange = async (step: number) => {
    const isValid = await validateStep(currentStep);
    if (isValid || step < currentStep) {
      setCurrentStep(step);
      await saveDraft();
    }
  };

  const saveDraft = async () => {
    const formData = getValues();
    try {
      const data = {
        applicationType: ApplicationType.BIBLE_SCHOOL,
        formData,
        attachments: formData.attachments || [],
        status: 'DRAFT',
      };
      if (draftId) {
        await api.updateApplication(draftId, {});
      } else {
        const result = await api.createApplication(data);
        setDraftId(result.id);
      }
    } catch (error) {
      console.error('Error saving draft:', error);
    }
  };

  const copyBankDetails = async () => {
    const details = `Account Name: ${BANK_DETAILS.accountName}\nBank: ${BANK_DETAILS.bankName}\nAccount Number: ${BANK_DETAILS.accountNumber}\nBranch Code: ${BANK_DETAILS.branchCode}\nBranch: ${BANK_DETAILS.branchName}\nSWIFT: ${BANK_DETAILS.swiftCode}`;
    await navigator.clipboard.writeText(details);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    try {
      const applicationData = {
        applicationType: ApplicationType.BIBLE_SCHOOL,
        formData: data,
        attachments: data.attachments || [],
        status: 'PENDING',
      };
      const result = await api.createApplication(applicationData);
      router.push(`/dashboard/applications/${result.id}?success=true`);
    } catch (error: any) {
      alert(error.message || 'Failed to submit application. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Calculate fees based on registration option
  const feeAmount = registrationOption === 'withACRP' ? 5000 : 3500; // Example amounts in cents

  return (
    <FormProvider {...methods}>
      <div className="mb-8">
        <h1 className="text-4xl font-display font-bold text-primary-dark mb-2">
          Bible School / Ordination Application
        </h1>
        <p className="text-gray-600">
          Complete all five steps to submit your application for Bible School and Ordination program.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <MultiStepForm
          steps={steps}
          currentStep={currentStep}
          onStepChange={handleStepChange}
          onSubmit={handleSubmit(onSubmit)}
          onSaveDraft={saveDraft}
          isLoading={isLoading}
          isValid={true}
        >
          {currentStep === 0 && <StepAPersonal />}
          {currentStep === 1 && <StepBSpiritual />}
          {currentStep === 2 && <StepCLeadership />}
          {currentStep === 3 && <StepDVision />}
          {currentStep === 4 && <StepEReferences fees={{ amount: feeAmount, option: registrationOption }} bankDetails={BANK_DETAILS} onCopy={copyBankDetails} copied={copied} />}
        </MultiStepForm>
      </form>
    </FormProvider>
  );
}

// Step A: Personal Info
function StepAPersonal() {
  const { register, formState: { errors } } = useFormContext();

  const genderOptions = Object.values(Gender).map((g) => ({
    value: g,
    label: g,
  }));

  const maritalStatusOptions = [
    { value: '', label: 'Select marital status' },
    { value: 'Single', label: 'Single' },
    { value: 'Married', label: 'Married' },
    { value: 'Divorced', label: 'Divorced' },
    { value: 'Widowed', label: 'Widowed' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <TextInput
          label="Full Name"
          {...register('fullName')}
          error={errors.fullName?.message as string}
          required
        />

        <TextInput
          label="ID Number"
          {...register('idNumber')}
          error={errors.idNumber?.message as string}
          required
          maxLength={13}
        />

        <Select
          label="Gender"
          options={genderOptions}
          {...register('gender')}
          error={errors.gender?.message as string}
          required
        />

        <Select
          label="Marital Status"
          options={maritalStatusOptions}
          {...register('maritalStatus')}
          error={errors.maritalStatus?.message as string}
          required
        />

        <TextInput
          label="Contact Number"
          type="tel"
          {...register('contactNumber')}
          error={errors.contactNumber?.message as string}
          required
        />

        <TextInput
          label="Email Address"
          type="email"
          {...register('email')}
          error={errors.email?.message as string}
          required
        />

        <TextArea
          label="Physical Address"
          rows={3}
          {...register('physicalAddress')}
          error={errors.physicalAddress?.message as string}
          required
          className="md:col-span-2"
        />

        <TextInput
          label="Country"
          {...register('country')}
          error={errors.country?.message as string}
          required
        />
      </div>
    </div>
  );
}

// Step B: Spiritual Background
function StepBSpiritual() {
  const { register, formState: { errors }, watch, setValue } = useFormContext();
  const baptized = watch('baptized');
  const attendLocalChurch = watch('attendLocalChurch');
  const serveInMinistry = watch('serveInMinistry');

  return (
    <div className="space-y-6">
      <TextInput
        label="Date You Accepted Christ (Optional)"
        type="date"
        {...register('dateAcceptedChrist')}
      />

      <div>
        <label className="flex items-center mb-4">
          <input
            type="checkbox"
            {...register('baptized')}
            className="h-4 w-4 rounded border-gray-300 text-accent-gold"
          />
          <span className="ml-2 text-sm font-medium">I have been baptized</span>
        </label>
        {baptized && (
          <TextInput
            label="Baptism Date"
            type="date"
            {...register('baptizedDate')}
            className="mt-2"
          />
        )}
      </div>

      <div>
        <label className="flex items-center mb-4">
          <input
            type="checkbox"
            {...register('attendLocalChurch')}
            className="h-4 w-4 rounded border-gray-300 text-accent-gold"
          />
          <span className="ml-2 text-sm font-medium">I attend a local church</span>
        </label>
        {attendLocalChurch && (
          <div className="mt-4 space-y-4">
            <TextInput
              label="Church Name"
              {...register('churchName')}
            />
            <TextInput
              label="Denomination"
              {...register('denomination')}
            />
            <TextInput
              label="Pastor Name"
              {...register('pastorName')}
            />
          </div>
        )}
      </div>

      <div>
        <label className="flex items-center mb-4">
          <input
            type="checkbox"
            {...register('serveInMinistry')}
            className="h-4 w-4 rounded border-gray-300 text-accent-gold"
          />
          <span className="ml-2 text-sm font-medium">I currently serve in ministry</span>
        </label>
        {serveInMinistry && (
          <TextArea
            label="Ministry Description"
            rows={4}
            {...register('ministryDescription')}
            className="mt-2"
          />
        )}
      </div>
    </div>
  );
}

// Step C: Leadership Interests
function StepCLeadership() {
  const { register, formState: { errors }, watch, setValue } = useFormContext();
  const leadershipRoles = watch('leadershipRoles') || [];

  const addLeadershipRole = () => {
    const current = leadershipRoles || [];
    setValue('leadershipRoles', [...current, { role: '', description: '' }]);
  };

  const removeLeadershipRole = (index: number) => {
    const current = leadershipRoles || [];
    setValue('leadershipRoles', current.filter((_: any, i: number) => i !== index));
  };

  return (
    <div className="space-y-6">
      <TextArea
        label="Why do you want to join Bible School? *"
        rows={6}
        {...register('whyJoin')}
        error={errors.whyJoin?.message as string}
        required
        helperText="Please provide at least 50 characters"
      />

      <div>
        <label className="block text-sm font-medium mb-4">
          Leadership Roles You're Interested In
        </label>
        {leadershipRoles.map((role: any, index: number) => (
          <div key={index} className="mb-4 p-4 border border-gray-200 rounded-lg">
            <div className="grid md:grid-cols-2 gap-4 mb-2">
              <TextInput
                label="Role"
                {...register(`leadershipRoles.${index}.role`)}
                defaultValue={role.role}
              />
              <div className="flex items-end">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => removeLeadershipRole(index)}
                >
                  Remove
                </Button>
              </div>
            </div>
            <TextArea
              label="Description"
              rows={3}
              {...register(`leadershipRoles.${index}.description`)}
              defaultValue={role.description}
            />
          </div>
        ))}
        <Button type="button" variant="outline" onClick={addLeadershipRole} size="sm">
          Add Leadership Role
        </Button>
      </div>

      <TextArea
        label="Previous Leadership Experience (Optional)"
        rows={4}
        {...register('previousLeadershipExperience')}
      />
    </div>
  );
}

// Step D: Vision & Calling
function StepDVision() {
  const { register, formState: { errors } } = useFormContext();

  return (
    <div className="space-y-6">
      <TextArea
        label="Your Calling Statement *"
        rows={8}
        {...register('callingStatement')}
        error={errors.callingStatement?.message as string}
        required
        helperText="Please provide at least 100 characters describing your calling"
      />

      <TextArea
        label="Leadership Ambitions (Optional)"
        rows={6}
        {...register('leadershipAmbitions')}
      />
    </div>
  );
}

// Step E: References & Fees
function StepEReferences({ fees, bankDetails, onCopy, copied }: any) {
  const { register, formState: { errors }, watch, setValue } = useFormContext();
  const attachments = watch('attachments') || [];
  const registrationOption = watch('registrationOption');

  return (
    <div className="space-y-6">
      <div className="border-t pt-6">
        <h3 className="text-lg font-semibold mb-4">Reference Information</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <TextInput
            label="Referee Name"
            {...register('refereeName')}
            error={errors.refereeName?.message as string}
            required
          />

          <TextInput
            label="Referee Contact"
            type="tel"
            {...register('refereeContact')}
            error={errors.refereeContact?.message as string}
            required
          />

          <TextInput
            label="Relationship"
            {...register('relationship')}
            error={errors.relationship?.message as string}
            required
            className="md:col-span-2"
          />
        </div>
      </div>

      <Card className="bg-accent-gold/10 border-accent-gold">
        <CardHeader>
          <CardTitle>Registration Fees</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <label className="flex items-center mb-2">
                <input
                  type="radio"
                  value="withACRP"
                  {...register('registrationOption')}
                  className="h-4 w-4 text-accent-gold"
                />
                <span className="ml-2 font-medium">
                  With ACRP Registration - R {fees.amount / 100}
                </span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="withoutACRP"
                  {...register('registrationOption')}
                  className="h-4 w-4 text-accent-gold"
                />
                <span className="ml-2 font-medium">
                  Without ACRP Registration - R {fees.amount / 100}
                </span>
              </label>
            </div>
            <p className="text-sm text-gray-600">
              Selected: {registrationOption === 'withACRP' ? 'With ACRP' : 'Without ACRP'} - R {fees.amount / 100}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Bank Details for Payment</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 font-mono text-sm">
            <p><strong>Account Name:</strong> {bankDetails.accountName}</p>
            <p><strong>Bank:</strong> {bankDetails.bankName}</p>
            <p><strong>Account Number:</strong> {bankDetails.accountNumber}</p>
            <p><strong>Branch Code:</strong> {bankDetails.branchCode}</p>
            <p><strong>Branch:</strong> {bankDetails.branchName}</p>
            <p><strong>SWIFT:</strong> {bankDetails.swiftCode}</p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onCopy}
            className="mt-4"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 mr-2" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 mr-2" />
                Copy Bank Details
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      <div className="border-t pt-6">
        <FileUpload
          label="Required Documents"
          accept=".pdf,.jpg,.jpeg,.png"
          maxSize={10 * 1024 * 1024}
          multiple
          required
          value={attachments}
          onChange={(files) => setValue('attachments', files)}
          onUpload={async (files) => {
            const uploaded = [];
            for (const file of files) {
              const result = await api.uploadFile(file, 'applications/bible-school');
              uploaded.push(result);
            }
            return uploaded;
          }}
          error={errors.attachments?.message as string}
          helperText="Upload ID copy (required) and proof of bank payment (required). Max 10MB per file."
        />
      </div>

      <div className="border-t pt-6">
        <TextInput
          label="Signature (Type your full name)"
          {...register('signature')}
          error={errors.signature?.message as string}
          required
          helperText="By typing your name, you declare that all information provided is true and accurate."
        />

        <TextInput
          label="Date"
          type="date"
          {...register('date')}
          required
          className="mt-4"
        />
      </div>
    </div>
  );
}

