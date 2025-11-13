'use client'

import { useStudyStore } from '@/store/useStudyStore'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { format, startOfWeek, addDays, isWithinInterval, parseISO } from 'date-fns'

export default function StatsOverview() {
  const { plans } = useStudyStore()

  if (plans.length === 0) return null

  const today = new Date()
  const weekStart = startOfWeek(today, { weekStartsOn: 1 })

  const weekData = Array.from({ length: 7 }, (_, i) => {
    const date = addDays(weekStart, i)
    const dateStr = format(date, 'yyyy-MM-dd')

    let completed = 0
    let total = 0

    plans.forEach(plan => {
      plan.dailyGoals.forEach(goal => {
        if (goal.date === dateStr) {
          total++
          if (goal.completed) completed++
        }
      })
    })

    return {
      day: format(date, 'EEE'),
      completed,
      total,
      percentage: total > 0 ? Math.round((completed / total) * 100) : 0
    }
  })

  const totalCompleted = plans.reduce((acc, plan) =>
    acc + plan.dailyGoals.filter(g => g.completed).length, 0
  )

  const totalGoals = plans.reduce((acc, plan) =>
    acc + plan.dailyGoals.length, 0
  )

  const completionRate = totalGoals > 0 ? Math.round((totalCompleted / totalGoals) * 100) : 0

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-6 mb-8">
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
        Weekly Progress
      </h3>

      <div className="mb-6 grid md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/30 dark:to-primary-800/30 p-4 rounded-lg">
          <p className="text-sm text-primary-700 dark:text-primary-300 mb-1">Total Goals</p>
          <p className="text-3xl font-bold text-primary-900 dark:text-primary-100">{totalGoals}</p>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30 p-4 rounded-lg">
          <p className="text-sm text-green-700 dark:text-green-300 mb-1">Completed</p>
          <p className="text-3xl font-bold text-green-900 dark:text-green-100">{totalCompleted}</p>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-800/30 p-4 rounded-lg">
          <p className="text-sm text-purple-700 dark:text-purple-300 mb-1">Completion Rate</p>
          <p className="text-3xl font-bold text-purple-900 dark:text-purple-100">{completionRate}%</p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={weekData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
          <XAxis
            dataKey="day"
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
          />
          <YAxis
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(15, 23, 42, 0.9)',
              border: 'none',
              borderRadius: '8px',
              color: '#fff'
            }}
            formatter={(value: any, name: string) => {
              if (name === 'completed') return [value, 'Completed']
              return [value, 'Total']
            }}
          />
          <Bar dataKey="completed" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
          <Bar dataKey="total" fill="#94a3b8" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
