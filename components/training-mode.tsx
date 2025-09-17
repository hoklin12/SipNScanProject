"use client"

import { useState } from "react"
import type { TrainingStep } from "@/app/page"

interface TrainingModeProps {
  trainingSteps: TrainingStep[]
  onUpdateStep: (stepId: string, completed: boolean) => void
  isTrainingMode: boolean
  onToggleTrainingMode: (enabled: boolean) => void
}

export function TrainingMode({ trainingSteps, onUpdateStep, isTrainingMode, onToggleTrainingMode }: TrainingModeProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const completedSteps = trainingSteps.filter((step) => step.completed).length
  const progressPercentage = (completedSteps / trainingSteps.length) * 100

  const handleStepComplete = (stepId: string) => {
    onUpdateStep(stepId, true)
    if (currentStepIndex < trainingSteps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1)
    }
  }

  const resetTraining = () => {
    trainingSteps.forEach((step) => onUpdateStep(step.id, false))
    setCurrentStepIndex(0)
  }

  const currentStep = trainingSteps[currentStepIndex]

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
            />
          </svg>
          <h1 className="text-2xl font-bold">Training Mode</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Training Mode</span>
            <button
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${isTrainingMode ? "bg-blue-600" : "bg-gray-200"}`}
              onClick={() => onToggleTrainingMode(!isTrainingMode)}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isTrainingMode ? "translate-x-6" : "translate-x-1"}`}
              />
            </button>
          </div>
          <button
            className="flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
            onClick={resetTraining}
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            Reset Training
          </button>
        </div>
      </div>

      {isTrainingMode && (
        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-amber-800">Training Mode Active</span>
          </div>
          <p className="text-sm text-amber-700">
            You're in sandbox mode. All actions are simulated and won't affect live orders.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white border border-gray-200 rounded-lg">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Training Progress</h2>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  {completedSteps} of {trainingSteps.length} completed
                </span>
              </div>
              <p className="text-sm text-gray-600 mt-1">
                Complete all training steps to become proficient with the seller interface
              </p>
            </div>
            <div className="p-6">
              <div className="mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span>Overall Progress</span>
                  <span>{Math.round(progressPercentage)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
              </div>

              <div className="space-y-4">
                {trainingSteps.map((step, index) => (
                  <div
                    key={step.id}
                    className={`p-4 border rounded-lg transition-colors ${
                      index === currentStepIndex
                        ? "border-blue-200 bg-blue-50"
                        : step.completed
                          ? "border-green-200 bg-green-50"
                          : "border-gray-200"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-1">
                        {step.completed ? (
                          <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                        ) : index === currentStepIndex ? (
                          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1.586a1 1 0 01.707.293l2.414 2.414a1 1 0 00.707.293H15"
                            />
                          </svg>
                        ) : (
                          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="10" />
                          </svg>
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium mb-1">{step.title}</h3>
                        <p className="text-sm text-gray-600 mb-2">{step.description}</p>
                        <p className="text-xs text-blue-600 font-medium">{step.action}</p>
                        {index === currentStepIndex && !step.completed && (
                          <button
                            className="mt-3 px-3 py-1 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700"
                            onClick={() => handleStepComplete(step.id)}
                          >
                            Mark as Complete
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white border border-gray-200 rounded-lg">
            <div className="p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Current Step</h3>
            </div>
            <div className="p-4">
              {currentStep ? (
                <div>
                  <h3 className="font-medium mb-2">{currentStep.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{currentStep.description}</p>
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm font-medium text-blue-800 mb-1">Next Action:</p>
                    <p className="text-sm text-blue-700">{currentStep.action}</p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-4">
                  <svg
                    className="w-12 h-12 text-green-600 mx-auto mb-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <p className="font-medium text-green-800">Training Complete!</p>
                  <p className="text-sm text-green-600">You've completed all training steps.</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg">
            <div className="p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Training Tips</h3>
            </div>
            <div className="p-4">
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2" />
                  <p>Take your time to understand each feature</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2" />
                  <p>Practice in training mode before handling live orders</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2" />
                  <p>Ask for help if you're unsure about any step</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2" />
                  <p>Reset training anytime to practice again</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
