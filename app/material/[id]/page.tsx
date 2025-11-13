'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useStudyStore } from '@/store/useStudyStore'
import { ArrowLeft, Calendar, Plus, Target, Trash2 } from 'lucide-react'
import { format } from 'date-fns'
import CreatePlanModal from '@/components/CreatePlanModal'
import PlanCard from '@/components/PlanCard'

export default function MaterialPage() {
  const params = useParams()
  const router = useRouter()
  const { getMaterialById, getPlansByMaterialId } = useStudyStore()
  const [showCreatePlan, setShowCreatePlan] = useState(false)

  const material = getMaterialById(params.id as string)
  const plans = getPlansByMaterialId(params.id as string)

  if (!material) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Material not found
          </h2>
          <button
            onClick={() => router.push('/dashboard')}
            className="text-primary-600 hover:text-primary-700"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <div className="bg-white dark:bg-slate-800 shadow-sm border-b border-gray-200 dark:border-slate-700">
        <div className="container mx-auto px-4 py-6">
          <button
            onClick={() => router.push('/dashboard')}
            className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-4 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </button>

          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {material.title}
              </h1>
              <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {format(new Date(material.uploadDate), 'MMMM d, yyyy')}
                </span>
                <span>{material.fileName}</span>
                {material.totalPages && <span>{material.totalPages} pages</span>}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <section className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Summary
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {material.summary}
              </p>
            </section>

            <section className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Study Plans
                </h2>
                <button
                  onClick={() => setShowCreatePlan(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-semibold"
                >
                  <Plus className="w-5 h-5" />
                  Create Plan
                </button>
              </div>

              {plans.length === 0 ? (
                <div className="text-center py-12">
                  <Target className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    No study plans yet
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Create a personalized study plan with custom deadlines
                  </p>
                  <button
                    onClick={() => setShowCreatePlan(true)}
                    className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-semibold"
                  >
                    Create Your First Plan
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {plans.map((plan) => (
                    <PlanCard key={plan.id} plan={plan} />
                  ))}
                </div>
              )}
            </section>
          </div>

          <div className="space-y-6">
            <section className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Key Concepts
              </h2>
              <div className="space-y-2">
                {material.keyConcepts.map((concept, index) => (
                  <div
                    key={index}
                    className="px-4 py-3 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-lg font-medium"
                  >
                    {concept}
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      {showCreatePlan && (
        <CreatePlanModal
          material={material}
          onClose={() => setShowCreatePlan(false)}
        />
      )}
    </div>
  )
}
