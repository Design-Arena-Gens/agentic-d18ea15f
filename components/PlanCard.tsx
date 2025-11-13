'use client'

import { Calendar, Target, CheckCircle, Circle } from 'lucide-react'
import { StudyPlan } from '@/store/useStudyStore'
import { useRouter } from 'next/navigation'
import { format, parseISO } from 'date-fns'

export default function PlanCard({ plan }: { plan: StudyPlan }) {
  const router = useRouter()

  const completedGoals = plan.dailyGoals.filter((g) => g.completed).length
  const progress = Math.round((completedGoals / plan.totalDays) * 100)

  return (
    <div
      onClick={() => router.push(`/plan/${plan.id}`)}
      className="bg-white dark:bg-slate-700 rounded-lg p-5 border border-gray-200 dark:border-slate-600 hover:shadow-lg transition-all cursor-pointer"
    >
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          {plan.title}
        </h3>
        {plan.completed ? (
          <span className="flex items-center gap-1 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full text-xs font-semibold">
            <CheckCircle className="w-4 h-4" />
            Completed
          </span>
        ) : (
          <span className="flex items-center gap-1 px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-xs font-semibold">
            <Circle className="w-4 h-4" />
            Active
          </span>
        )}
      </div>

      <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
        <span className="flex items-center gap-1">
          <Calendar className="w-4 h-4" />
          {format(parseISO(plan.startDate), 'MMM d')} - {format(parseISO(plan.endDate), 'MMM d')}
        </span>
        <span className="flex items-center gap-1">
          <Target className="w-4 h-4" />
          {plan.totalDays} days
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-700 dark:text-gray-300 font-medium">Progress</span>
          <span className="text-gray-700 dark:text-gray-300 font-semibold">
            {completedGoals}/{plan.totalDays} days
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-slate-600 rounded-full h-2.5">
          <div
            className="bg-primary-600 h-2.5 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  )
}
