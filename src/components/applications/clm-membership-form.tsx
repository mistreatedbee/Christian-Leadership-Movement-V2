'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { MultiStepForm } from '@/components/form/multi-step-form';
import { TextInput } from '@/components/form/text-input';
import { TextArea } from '@/components/form/textarea-input';
import { Select } from '@/components/form/select-input';
import { FileUpload } from '@/components/form/file-upload';
import { api } from '@/lib/api';
import { useAuth } from '@/hooks/useAuth';
import { useFormContext } from 'react-hook-form';
import {
  Province,
  ResidentialStatus,
  PopulationGroup,
  Gender,
  ApplicationType,
} from '@/types';
import { validateSouthAfricanID, calculateAge } from '@/utils/helpers';

// Step 1: Personal Info Schema
const step1Schema = z.object({
  nationalId: z.string().min(13).max(13).refine(validateSouthAfricanID, {
    message: 'Invalid South African ID number',
  }),
  nationality: z.string().min(1, 'Nationality is required'),
  title: z.string().optional(),
  initials: z.string().optional(),
  firstName: z.string().min(2, 'First name is required'),
  middleName: z.string().optional(),
  lastName: z.string().min(2, 'Last name is required'),
  preferredName: z.string().optional(),
  dateOfBirth: z.string().refine(
    (date) => {
      const age = calculateAge(new Date(date));
      return age >= 16;
    },
    { message: 'You must be at least 16 years old' }
  ),
  gender: z.nativeEnum(Gender),
  city: z.string().optional(),
  postalCode: z.string().optional(),
  province: z.nativeEnum(Province),
  residentialStatus: z.nativeEnum(ResidentialStatus),
  phone: z.string().min(10, 'Phone number is required'),
  email: z.string().email('Invalid email address'),
  languageHome: z.string().min(1, 'Home language is required'),
  otherLanguages: z.array(z.string()).default([]),
  populationGroup: z.nativeEnum(PopulationGroup),
  disability: z.object({
    none: z.boolean(),
    sight: z.boolean(),
    hearing: z.boolean(),
    speech: z.boolean(),
    physical: z.boolean(),
    other: z.string().optional(),
  }),
});

// Step 2: Ministry Involvement Schema
const step2Schema = z.object({
  currentMinistryName: z.string().optional(),
  denomination: z.string().optional(),
  ministryType: z.array(z.string()).min(1, 'Select at least one ministry type'),
  ministryPosition: z.string().optional(),
  ministryWeb: z.string().url().optional().or(z.literal('')),
  yearsPartTime: z.number().min(0).default(0),
  yearsFullTime: z.number().min(0).default(0),
  primaryIncomeSource: z.string().min(1, 'Primary income source is required'),
});

// Step 3: Qualifications & References Schema
const step3Schema = z.object({
  highSchool: z.string().optional(),
  highestMinistryQualification: z.string().optional(),
  highestOtherQualification: z.string().optional(),
  otherTraining: z.string().optional(),
  referenceName: z.string().min(2, 'Reference name is required'),
  referenceSurname: z.string().min(2, 'Reference surname is required'),
  referenceContact: z.string().min(10, 'Reference contact is required'),
  referenceTitle: z.string().optional(),
  referenceEmail: z.string().email('Invalid email address'),
  attachments: z.array(z.any()).min(1, 'ID copy is required'),
  declarationSigned: z.string().min(2, 'Declaration signature is required'),
  declarationDate: z.string(),
});

const fullSchema = step1Schema.merge(step2Schema).merge(step3Schema);
type FormData = z.infer<typeof fullSchema>;

const steps = [
  { id: 'personal', title: 'Personal Info', description: 'Your personal information' },
  { id: 'ministry', title: 'Ministry Involvement', description: 'Your ministry background' },
  {
    id: 'qualifications',
    title: 'Qualifications & References',
    description: 'Your qualifications and references',
  },
];

export function CLMMembershipForm() {
  const router = useRouter();
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [draftId, setDraftId] = useState<string | null>(null);

  const methods = useForm<FormData>({
    resolver: zodResolver(fullSchema),
    defaultValues: {
      email: user?.email || '',
      disability: {
        none: true,
        sight: false,
        hearing: false,
        speech: false,
        physical: false,
      },
      ministryType: [],
      otherLanguages: [],
      yearsPartTime: 0,
      yearsFullTime: 0,
      attachments: [],
      declarationDate: new Date().toISOString().split('T')[0],
    },
    mode: 'onChange',
  });

  const { handleSubmit, trigger, watch, setValue, getValues } = methods;
  const watchedFields = watch();

  // Auto-save draft every 15 seconds
  useEffect(() => {
    const interval = setInterval(async () => {
      if (currentStep > 0) {
        await saveDraft();
      }
    }, 15000);

    return () => clearInterval(interval);
  }, [currentStep, watchedFields]);

  // Validate current step before moving
  const validateStep = async (step: number) => {
    let fieldsToValidate: (keyof FormData)[] = [];

    if (step === 0) {
      fieldsToValidate = Object.keys(step1Schema.shape) as (keyof FormData)[];
    } else if (step === 1) {
      fieldsToValidate = Object.keys(step2Schema.shape) as (keyof FormData)[];
    } else if (step === 2) {
      fieldsToValidate = Object.keys(step3Schema.shape) as (keyof FormData)[];
    }

    const isValid = await trigger(fieldsToValidate as any);
    return isValid;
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
        applicationType: ApplicationType.CLM_MEMBERSHIP,
        formData,
        attachments: formData.attachments || [],
        status: 'DRAFT',
      };

      if (draftId) {
        // Update existing draft
        await api.updateApplication(draftId, {});
      } else {
        // Create new draft
        const result = await api.createApplication(data);
        setDraftId(result.id);
      }
    } catch (error) {
      console.error('Error saving draft:', error);
    }
  };

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    try {
      const applicationData = {
        applicationType: ApplicationType.CLM_MEMBERSHIP,
        formData: data,
        attachments: data.attachments || [],
        status: 'PENDING',
      };

      const result = await api.createApplication(applicationData);
      router.push(`/dashboard/applications/${result.id}?success=true`);
    } catch (error: any) {
      console.error('Error submitting application:', error);
      alert(error.message || 'Failed to submit application. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <FormProvider {...methods}>
      <div className="mb-8">
        <h1 className="text-4xl font-display font-bold text-primary-dark mb-2">
          CLM Membership Application
        </h1>
        <p className="text-gray-600">
          Complete all three steps to submit your application for Christian Leadership Movement membership.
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
          {currentStep === 0 && <Step1PersonalInfo />}
          {currentStep === 1 && <Step2MinistryInvolvement />}
          {currentStep === 2 && <Step3Qualifications />}
        </MultiStepForm>
      </form>
    </FormProvider>
  );
}

// Step 1: Personal Info Component
function Step1PersonalInfo() {
  const { register, formState: { errors }, setValue, watch } = useFormContext<FormData>();

  const provinceOptions = Object.values(Province).map((p) => ({
    value: p,
    label: p.replace(/([A-Z])/g, ' $1').trim(),
  }));

  const residentialStatusOptions = Object.values(ResidentialStatus).map((rs) => ({
    value: rs,
    label: rs,
  }));

  const populationGroupOptions = Object.values(PopulationGroup).map((pg) => ({
    value: pg,
    label: pg.replace(/_/g, ' '),
  }));

  const genderOptions = Object.values(Gender).map((g) => ({
    value: g,
    label: g,
  }));

  const disability = watch('disability') || { none: true };

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <TextInput
          label="South African ID Number"
          {...register('nationalId')}
          error={errors.nationalId?.message as string}
          required
          maxLength={13}
        />

        <TextInput
          label="Nationality"
          {...register('nationality')}
          error={errors.nationality?.message as string}
          required
        />

        <Select
          label="Title (Optional)"
          options={[
            { value: '', label: 'Select title' },
            { value: 'Ps', label: 'Pastor' },
            { value: 'Bp', label: 'Bishop' },
            { value: 'Mr', label: 'Mr' },
            { value: 'Mrs', label: 'Mrs' },
            { value: 'Ms', label: 'Ms' },
            { value: 'Dr', label: 'Dr' },
          ]}
          {...register('title')}
        />

        <TextInput
          label="Initials (Optional)"
          {...register('initials')}
          maxLength={10}
        />

        <TextInput
          label="First Name"
          {...register('firstName')}
          error={errors.firstName?.message as string}
          required
        />

        <TextInput
          label="Middle Name (Optional)"
          {...register('middleName')}
        />

        <TextInput
          label="Last Name"
          {...register('lastName')}
          error={errors.lastName?.message as string}
          required
        />

        <TextInput
          label="Preferred Name (Optional)"
          {...register('preferredName')}
        />

        <TextInput
          label="Date of Birth"
          type="date"
          {...register('dateOfBirth')}
          error={errors.dateOfBirth?.message as string}
          required
        />

        <Select
          label="Gender"
          options={genderOptions}
          {...register('gender')}
          error={errors.gender?.message as string}
          required
        />

        <TextInput
          label="City"
          {...register('city')}
        />

        <TextInput
          label="Postal Code"
          {...register('postalCode')}
        />

        <Select
          label="Province"
          options={provinceOptions}
          {...register('province')}
          error={errors.province?.message as string}
          required
        />

        <Select
          label="Residential Status"
          options={residentialStatusOptions}
          {...register('residentialStatus')}
          error={errors.residentialStatus?.message as string}
          required
        />

        <TextInput
          label="Phone Number"
          type="tel"
          {...register('phone')}
          error={errors.phone?.message as string}
          required
        />

        <TextInput
          label="Email Address"
          type="email"
          {...register('email')}
          error={errors.email?.message as string}
          required
        />

        <TextInput
          label="Home Language"
          {...register('languageHome')}
          error={errors.languageHome?.message as string}
          required
        />

        <Select
          label="Population Group"
          options={populationGroupOptions}
          {...register('populationGroup')}
          error={errors.populationGroup?.message as string}
          required
        />
      </div>

      <div className="border-t pt-6">
        <label className="block text-sm font-medium mb-4">Disability Information</label>
        <div className="space-y-3">
          <label className="flex items-center">
            <input
              type="checkbox"
              {...register('disability.none')}
              checked={disability.none}
              onChange={(e) => {
                setValue('disability.none', e.target.checked);
                if (e.target.checked) {
                  setValue('disability.sight', false);
                  setValue('disability.hearing', false);
                  setValue('disability.speech', false);
                  setValue('disability.physical', false);
                }
              }}
              className="h-4 w-4 rounded border-gray-300 text-accent-gold"
            />
            <span className="ml-2 text-sm">None</span>
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              {...register('disability.sight')}
              className="h-4 w-4 rounded border-gray-300 text-accent-gold"
            />
            <span className="ml-2 text-sm">Sight</span>
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              {...register('disability.hearing')}
              className="h-4 w-4 rounded border-gray-300 text-accent-gold"
            />
            <span className="ml-2 text-sm">Hearing</span>
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              {...register('disability.speech')}
              className="h-4 w-4 rounded border-gray-300 text-accent-gold"
            />
            <span className="ml-2 text-sm">Speech</span>
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              {...register('disability.physical')}
              className="h-4 w-4 rounded border-gray-300 text-accent-gold"
            />
            <span className="ml-2 text-sm">Physical</span>
          </label>
          {!disability.none && (
            <TextInput
              label="Other (please specify)"
              {...register('disability.other')}
            />
          )}
        </div>
      </div>
    </div>
  );
}

// Step 2: Ministry Involvement Component
function Step2MinistryInvolvement() {
  const { register, formState: { errors }, setValue, watch } = useFormContext<FormData>();

  const ministryTypes = [
    'LocalChurch',
    'TeachingInstitution',
    'Counselling',
    'YouthChild',
    'Other',
    'NotApplicable',
  ];

  const selectedTypes = watch('ministryType') || [];

  return (
    <div className="space-y-6">
      <TextInput
        label="Current Ministry Name"
        {...register('currentMinistryName')}
      />

      <TextInput
        label="Denomination"
        {...register('denomination')}
      />

      <div>
        <label className="block text-sm font-medium mb-4">
          Ministry Type <span className="text-red-500">*</span>
        </label>
        <div className="space-y-3">
          {ministryTypes.map((type) => (
            <label key={type} className="flex items-center">
              <input
                type="checkbox"
                checked={selectedTypes.includes(type)}
                onChange={(e) => {
                  const current = selectedTypes || [];
                  if (e.target.checked) {
                    setValue('ministryType', [...current, type]);
                  } else {
                    setValue(
                      'ministryType',
                      current.filter((t: string) => t !== type)
                    );
                  }
                }}
                className="h-4 w-4 rounded border-gray-300 text-accent-gold"
              />
              <span className="ml-2 text-sm">
                {type.replace(/([A-Z])/g, ' $1').trim()}
              </span>
            </label>
          ))}
        </div>
        {errors.ministryType && (
          <p className="text-red-500 text-sm mt-1">
            {errors.ministryType.message as string}
          </p>
        )}
      </div>

      <TextInput
        label="Ministry Position"
        {...register('ministryPosition')}
      />

      <TextInput
        label="Ministry Website (Optional)"
        type="url"
        {...register('ministryWeb')}
        error={errors.ministryWeb?.message as string}
      />

      <div className="grid md:grid-cols-2 gap-6">
        <TextInput
          label="Years of Part-Time Ministry"
          type="number"
          {...register('yearsPartTime', { valueAsNumber: true })}
          min={0}
        />

        <TextInput
          label="Years of Full-Time Ministry"
          type="number"
          {...register('yearsFullTime', { valueAsNumber: true })}
          min={0}
        />
      </div>

      <Select
        label="Primary Income Source"
        options={[
          { value: '', label: 'Select income source' },
          { value: 'Ministry', label: 'Ministry' },
          { value: 'NonMinistry', label: 'Non-Ministry' },
          { value: 'None', label: 'None' },
          { value: 'Other', label: 'Other' },
        ]}
        {...register('primaryIncomeSource')}
        error={errors.primaryIncomeSource?.message as string}
        required
      />
    </div>
  );
}

// Step 3: Qualifications & References Component
function Step3Qualifications() {
  const { register, formState: { errors }, setValue, watch } = useFormContext<FormData>();
  const attachments = watch('attachments') || [];

  return (
    <div className="space-y-6">
      <TextInput
        label="High School"
        {...register('highSchool')}
      />

      <TextInput
        label="Highest Ministry Qualification"
        {...register('highestMinistryQualification')}
      />

      <TextInput
        label="Highest Other Qualification"
        {...register('highestOtherQualification')}
      />

      <TextArea
        label="Other Training"
        rows={4}
        {...register('otherTraining')}
      />

      <div className="border-t pt-6">
        <h3 className="text-lg font-semibold mb-4">Reference Information</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <TextInput
            label="Reference First Name"
            {...register('referenceName')}
            error={errors.referenceName?.message as string}
            required
          />

          <TextInput
            label="Reference Last Name"
            {...register('referenceSurname')}
            error={errors.referenceSurname?.message as string}
            required
          />

          <TextInput
            label="Reference Title (Optional)"
            {...register('referenceTitle')}
          />

          <TextInput
            label="Reference Contact"
            type="tel"
            {...register('referenceContact')}
            error={errors.referenceContact?.message as string}
            required
          />

          <TextInput
            label="Reference Email"
            type="email"
            {...register('referenceEmail')}
            error={errors.referenceEmail?.message as string}
            required
            className="md:col-span-2"
          />
        </div>
      </div>

      <div className="border-t pt-6">
        <FileUpload
          label="Attachments (ID Copy Required)"
          accept=".pdf,.jpg,.jpeg,.png"
          maxSize={10 * 1024 * 1024}
          multiple
          required
          value={attachments}
          onChange={(files) => setValue('attachments', files)}
          onUpload={async (files) => {
            const uploaded = [];
            for (const file of files) {
              const result = await api.uploadFile(file, 'applications/clm');
              uploaded.push(result);
            }
            return uploaded;
          }}
          error={errors.attachments?.message as string}
          helperText="Upload ID copy (required) and any certificates or other documents (optional). Max 10MB per file."
        />
      </div>

      <div className="border-t pt-6">
        <TextInput
          label="Declaration Signature (Type your full name)"
          {...register('declarationSigned')}
          error={errors.declarationSigned?.message as string}
          required
          helperText="By typing your name, you declare that all information provided is true and accurate."
        />

        <TextInput
          label="Declaration Date"
          type="date"
          {...register('declarationDate')}
          required
          className="mt-4"
        />
      </div>
    </div>
  );
}

