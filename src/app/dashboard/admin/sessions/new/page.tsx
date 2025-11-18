'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TextInput } from '@/components/form/text-input';
import { TextArea } from '@/components/form/textarea-input';
import { Select } from '@/components/form/select-input';
import { FileUpload } from '@/components/form/file-upload';
import { api } from '@/lib/api';
import { MeetingType } from '@/types';

const sessionSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  startDatetime: z.string().min(1, 'Start date and time are required'),
  endDatetime: z.string().min(1, 'End date and time are required'),
  meetingLink: z.string().url('Invalid URL'),
  meetingType: z.nativeEnum(MeetingType),
  location: z.string().optional(),
  capacity: z.number().min(1).optional(),
  materials: z.array(z.any()).default([]),
  published: z.boolean().default(true),
});

type SessionFormData = z.infer<typeof sessionSchema>;

export default function NewSessionPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<SessionFormData>({
    resolver: zodResolver(sessionSchema),
    defaultValues: {
      materials: [],
      published: true,
    },
  });

  const materials = watch('materials') || [];

  const meetingTypeOptions = Object.values(MeetingType).map((type) => ({
    value: type,
    label: type.replace(/_/g, ' '),
  }));

  const onSubmit = async (data: SessionFormData) => {
    setIsLoading(true);
    try {
      const sessionData = {
        ...data,
        materials: materials.map((m: any) => ({
          fileUrl: m.fileUrl || m.url,
          fileName: m.fileName || m.name,
        })),
      };

      await api.createSession(sessionData);
      router.push('/dashboard/admin/sessions');
    } catch (error: any) {
      console.error('Error creating session:', error);
      alert(error.message || 'Failed to create session. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-4xl font-display font-bold text-primary-dark mb-2">
          Create New Session
        </h1>
        <p className="text-gray-600">Schedule a new Bible School session</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Card>
          <CardHeader>
            <CardTitle>Session Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <TextInput
              label="Session Title"
              {...register('title')}
              error={errors.title?.message}
              required
              placeholder="Introduction to Biblical Leadership"
            />

            <TextArea
              label="Description"
              rows={6}
              {...register('description')}
              error={errors.description?.message}
              required
              placeholder="Describe the session content and objectives..."
            />

            <div className="grid md:grid-cols-2 gap-6">
              <TextInput
                label="Start Date & Time"
                type="datetime-local"
                {...register('startDatetime')}
                error={errors.startDatetime?.message}
                required
              />

              <TextInput
                label="End Date & Time"
                type="datetime-local"
                {...register('endDatetime')}
                error={errors.endDatetime?.message}
                required
              />
            </div>

            <Select
              label="Meeting Type"
              options={meetingTypeOptions}
              {...register('meetingType')}
              error={errors.meetingType?.message}
              required
            />

            <TextInput
              label="Meeting Link (URL)"
              type="url"
              {...register('meetingLink')}
              error={errors.meetingLink?.message}
              required
              placeholder="https://teams.microsoft.com/..."
              helperText="URL for Teams, Zoom, Google Meet, or other meeting platform"
            />

            <TextInput
              label="Location (Optional)"
              {...register('location')}
              placeholder="Physical location if in-person"
            />

            <TextInput
              label="Capacity (Optional)"
              type="number"
              min={1}
              {...register('capacity', { valueAsNumber: true })}
              error={errors.capacity?.message}
              placeholder="Maximum number of attendees"
            />

            <div>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  {...register('published')}
                  className="h-4 w-4 rounded border-gray-300 text-accent-gold"
                />
                <span className="ml-2 text-sm font-medium">
                  Publish session (make it visible to members)
                </span>
              </label>
            </div>

            <div className="border-t pt-6">
              <FileUpload
                label="Session Materials (Optional)"
                accept=".pdf,.doc,.docx,.pptx"
                maxSize={50 * 1024 * 1024}
                multiple
                value={materials}
                onChange={(files) => setValue('materials', files)}
                onUpload={async (files) => {
                  const uploaded = [];
                  for (const file of files) {
                    const result = await api.uploadFile(file, `sessions/${Date.now()}`);
                    uploaded.push(result);
                  }
                  return uploaded;
                }}
                helperText="Upload PDFs, documents, or presentations for this session. Max 50MB per file."
              />
            </div>

            <div className="flex gap-4 pt-4 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                disabled={isLoading}
              >
                Cancel
              </Button>
              <Button type="submit" variant="accent" disabled={isLoading}>
                {isLoading ? 'Creating Session...' : 'Create Session'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}

