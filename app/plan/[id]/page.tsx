'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useStudyStore } from '@/store/useStudyStore'
import { ArrowLeft, Calendar, CheckCircle, Circle, Trash2 } from 'lucide-react'
import { format, parseISO, isToday, isPast, isFuture } from 'date-fns'
import DailyGoalCard from '@/components/DailyGoalCard'

export default function PlanPage() {
  const params = useParams()
  const router = useRouter()
  const { plans, getMaterialById, deletePlan } = useStudyStore()

  const plan = plans.find((p) => p.id === params.id)
  const material = plan ? getMaterialById(plan.materialId) : null

  if (!plan || !material) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Plan not found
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

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this study plan?')) {
      deletePlan(plan.id)
      router.push(`/material/${material.id}`)
    }
  }

  const completedGoals = plan.dailyGoals.filter((g) => g.completed).length
  const progress = Math.round((completedGoals / plan.totalDays) * 100)

  const todayGoals = plan.dailyGoals.filter((g) => isToday(parseISO(g.date)))
  const upcomingGoals = plan.dailyGoals.filter(
    (g) => isFuture(parseISO(g.date)) && !isToday(parseISO(g.date))
  )
  const pastGoals = plan.dailyGoals.filter((g) => isPast(parseISO(g.date)) && !isToday(parseISO(g.date)))

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <div className="bg-white dark:bg-slate-800 shadow-sm border-b border-gray-200 dark:border-slate-700">
        <div className="container mx-auto px-4 py-6">
          <button
            onClick={() => router.push(`/material/${material.id}`)}
            className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-4 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Material
          </button>

          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {plan.title}
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                {material.title}
              </p>
            </div>
            <button
              onClick={handleDelete}
              className="px-4 py-2 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors flex items-center gap-2"
            >
              <Trash2 className="w-5 h-5" />
              Delete Plan
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-primary-50 dark:bg-primary-900/30 p-4 rounded-lg">
              <div className="flex items-center gap-2 text-primary-700 dark:text-primary-300 mb-2">
                <Calendar className="w-5 h-5" />
                <span className="font-semibold">Duration</span>
              </div>
              <p className="text-2xl font-bold text-primary-900 dark:text-primary-100">
                {plan.totalDays} days
              </p>
              <p className="text-sm text-primary-700 dark:text-primary-300 mt-1">
                {format(parseISO(plan.startDate), 'MMM d')} -{' '}
                {format(parseISO(plan.endDate), 'MMM d, yyyy')}
              </p>
            </div>

            <div className="bg-green-50 dark:bg-green-900/30 p-4 rounded-lg">
              <div className="flex items-center gap-2 text-green-700 dark:text-green-300 mb-2">
                <CheckCircle className="w-5 h-5" />
                <span className="font-semibold">Completed</span>
              </div>
              <p className="text-2xl font-bold text-green-900 dark:text-green-100">
                {completedGoals}/{plan.totalDays}
              </p>
              <div className="mt-2 w-full bg-green-200 dark:bg-green-800 rounded-full h-2">
                <div
                  className="bg-green-600 dark:bg-green-400 h-2 rounded-full transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="bg-purple-50 dark:bg-purple-900/30 p-4 rounded-lg">
              <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300 mb-2">
                <Circle className="w-5 h-5" />
                <span className="font-semibold">Status</span>
              </div>
              <p className="text-2xl font-bold text-purple-900 dark:text-purple-100">
                {plan.completed ? 'Complete' : 'Active'}
              </p>
              <p className="text-sm text-purple-700 dark:text-purple-300 mt-1">
                {progress}% progress
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {todayGoals.length > 0 && (
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <span className="w-3 h-3 bg-primary-600 rounded-full animate-pulse" />
              Today's Goals
            </h2>
            <div className="space-y-4">
              {todayGoals.map((goal) => (
                <DailyGoalCard key={goal.day} goal={goal} planId={plan.id} />
              ))}
            </div>
          </section>
        )}

        {upcomingGoals.length > 0 && (
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Upcoming Goals
            </h2>
            <div className="space-y-4">
              {upcomingGoals.map((goal) => (
                <DailyGoalCard key={goal.day} goal={goal} planId={plan.id} />
              ))}
            </div>
          </section>
        )}

        {pastGoals.length > 0 && (
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Past Goals
            </h2>
            <div className="space-y-4">
              {pastGoals.map((goal) => (
                <DailyGoalCard key={goal.day} goal={goal} planId={plan.id} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
