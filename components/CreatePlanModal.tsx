'use client'

import { useState } from 'react'
import { X, Calendar, Target } from 'lucide-react'
import { useStudyStore, StudyMaterial, DailyGoal } from '@/store/useStudyStore'
import { useRouter } from 'next/navigation'
import { addDays, format } from 'date-fns'

export default function CreatePlanModal({
  material,
  onClose,
}: {
  material: StudyMaterial
  onClose: () => void
}) {
  const [planName, setPlanName] = useState(`${material.title} - Study Plan`)
  const [duration, setDuration] = useState(14)
  const [startDate, setStartDate] = useState(format(new Date(), 'yyyy-MM-dd'))
  const { addPlan } = useStudyStore()
  const router = useRouter()

  const handleCreate = () => {
    const start = new Date(startDate)
    const end = addDays(start, duration - 1)

    const conceptsPerDay = Math.ceil(material.keyConcepts.length / duration)
    const dailyGoals: DailyGoal[] = []

    for (let i = 0; i < duration; i++) {
      const dayDate = addDays(start, i)
      const startIdx = i * conceptsPerDay
      const endIdx = Math.min(startIdx + conceptsPerDay, material.keyConcepts.length)
      const dayConcepts = material.keyConcepts.slice(startIdx, endIdx)

      dailyGoals.push({
        day: i + 1,
        date: format(dayDate, 'yyyy-MM-dd'),
        content: `Study concepts ${startIdx + 1} to ${endIdx}`,
        concepts: dayConcepts,
        completed: false,
      })
    }

    const plan = {
      id: `plan-${Date.now()}`,
      materialId: material.id,
      title: planName,
      startDate: format(start, 'yyyy-MM-dd'),
      endDate: format(end, 'yyyy-MM-dd'),
      totalDays: duration,
      dailyGoals,
      completed: false,
    }

    addPlan(plan)
    router.push(`/plan/${plan.id}`)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-slate-800 rounded-xl max-w-2xl w-full p-6 shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Create Study Plan
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Plan Name
            </label>
            <input
              type="text"
              value={planName}
              onChange={(e) => setPlanName(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 dark:text-white"
              placeholder="Enter plan name"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                <Calendar className="w-4 h-4 inline mr-1" />
                Start Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                <Target className="w-4 h-4 inline mr-1" />
                Duration (days)
              </label>
              <input
                type="number"
                min="1"
                max="365"
                value={duration}
                onChange={(e) => setDuration(parseInt(e.target.value) || 1)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 dark:text-white"
              />
            </div>
          </div>

          <div className="bg-primary-50 dark:bg-primary-900/30 p-4 rounded-lg">
            <h3 className="font-semibold text-primary-900 dark:text-primary-100 mb-2">
              Plan Overview
            </h3>
            <ul className="space-y-2 text-sm text-primary-800 dark:text-primary-200">
              <li>• Total concepts to cover: {material.keyConcepts.length}</li>
              <li>• Concepts per day: ~{Math.ceil(material.keyConcepts.length / duration)}</li>
              <li>
                • End date: {format(addDays(new Date(startDate), duration - 1), 'MMMM d, yyyy')}
              </li>
            </ul>
          </div>

          <div className="bg-yellow-50 dark:bg-yellow-900/30 p-4 rounded-lg border border-yellow-200 dark:border-yellow-800">
            <p className="text-sm text-yellow-800 dark:text-yellow-200">
              <strong>Reminder:</strong> You'll receive daily notifications to help you stay on track
              with your study goals.
            </p>
          </div>
        </div>

        <div className="mt-6 flex gap-4">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 bg-gray-200 dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-slate-600 transition-colors font-semibold"
          >
            Cancel
          </button>
          <button
            onClick={handleCreate}
            disabled={!planName.trim() || duration < 1}
            className="flex-1 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Create Plan
          </button>
        </div>
      </div>
    </div>
  )
}
