'use client';

import React, { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Step {
  id: string;
  title: string;
  description?: string;
}

interface MultiStepFormProps {
  steps: Step[];
  currentStep: number;
  onStepChange: (step: number) => void;
  onSubmit: () => void | Promise<void>;
  onSaveDraft?: () => void | Promise<void>;
  children: ReactNode;
  isLoading?: boolean;
  isValid?: boolean;
}

export function MultiStepForm({
  steps,
  currentStep,
  onStepChange,
  onSubmit,
  onSaveDraft,
  children,
  isLoading = false,
  isValid = true,
}: MultiStepFormProps) {
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === steps.length - 1;

  const handleNext = () => {
    if (!isLastStep && isValid) {
      onStepChange(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (!isFirstStep) {
      onStepChange(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    if (isValid && isLastStep) {
      await onSubmit();
    }
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                      index === currentStep
                        ? 'bg-accent-gold text-white'
                        : index < currentStep
                        ? 'bg-primary-dark text-white'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {index < currentStep ? '✓' : index + 1}
                  </div>
                  <p
                    className={`mt-2 text-xs text-center ${
                      index === currentStep ? 'text-primary-dark font-semibold' : 'text-gray-500'
                    }`}
                  >
                    {step.title}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`h-0.5 flex-1 mx-2 mt-[-20px] ${
                      index < currentStep ? 'bg-primary-dark' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
        <CardTitle>{steps[currentStep].title}</CardTitle>
        {steps[currentStep].description && (
          <p className="text-sm text-gray-600 mt-2">{steps[currentStep].description}</p>
        )}
      </CardHeader>
      <CardContent>
        <div className="min-h-[400px] mb-6">{children}</div>

        <div className="flex items-center justify-between pt-6 border-t">
          <div className="flex gap-4">
            {!isFirstStep && (
              <Button
                type="button"
                variant="outline"
                onClick={handlePrevious}
                disabled={isLoading}
              >
                <ChevronLeft className="h-4 w-4 mr-2" />
                Previous
              </Button>
            )}
            {onSaveDraft && (
              <Button
                type="button"
                variant="ghost"
                onClick={onSaveDraft}
                disabled={isLoading}
              >
                Save Draft
              </Button>
            )}
          </div>

          <div className="flex gap-4">
            {!isLastStep ? (
              <Button
                type="button"
                variant="primary"
                onClick={handleNext}
                disabled={!isValid || isLoading}
              >
                Next
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button
                type="button"
                variant="accent"
                onClick={handleSubmit}
                disabled={!isValid || isLoading}
              >
                {isLoading ? 'Submitting...' : 'Submit Application'}
              </Button>
            )}
          </div>
        </div>

        <div className="text-sm text-gray-500 mt-4 text-center">
          Step {currentStep + 1} of {steps.length}
        </div>
      </CardContent>
    </Card>
  );
}

