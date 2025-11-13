'use client'

import { useState } from 'react'
import { CheckCircle, Circle, Calendar, ChevronDown, ChevronUp } from 'lucide-react'
import { DailyGoal, useStudyStore } from '@/store/useStudyStore'
import { format, parseISO } from 'date-fns'

export default function DailyGoalCard({ goal, planId }: { goal: DailyGoal; planId: string }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [notes, setNotes] = useState(goal.notes || '')
  const { updateDailyGoal } = useStudyStore()

  const handleToggleComplete = () => {
    updateDailyGoal(planId, goal.day, !goal.completed, notes)
  }

  const handleSaveNotes = () => {
    updateDailyGoal(planId, goal.day, goal.completed, notes)
  }

  return (
    <div
      className={`bg-white dark:bg-slate-800 rounded-lg shadow-md border-2 transition-all ${
        goal.completed
          ? 'border-green-500 dark:border-green-600'
          : 'border-gray-200 dark:border-slate-700'
      }`}
    >
      <div className="p-5">
        <div className="flex items-start gap-4">
          <button
            onClick={handleToggleComplete}
            className="mt-1 flex-shrink-0 transition-transform hover:scale-110"
          >
            {goal.completed ? (
              <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
            ) : (
              <Circle className="w-8 h-8 text-gray-400 dark:text-gray-500" />
            )}
          </button>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-4 mb-2">
              <h3
                className={`text-lg font-semibold ${
                  goal.completed
                    ? 'text-gray-500 dark:text-gray-400 line-through'
                    : 'text-gray-900 dark:text-white'
                }`}
              >
                Day {goal.day}: {goal.content}
              </h3>
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="p-1 hover:bg-gray-100 dark:hover:bg-slate-700 rounded transition-colors flex-shrink-0"
              >
                {isExpanded ? (
                  <ChevronUp className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                )}
              </button>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-3">
              <Calendar className="w-4 h-4" />
              <span>{format(parseISO(goal.date), 'EEEE, MMMM d, yyyy')}</span>
            </div>

            {isExpanded && (
              <div className="mt-4 space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Concepts to Study:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {goal.concepts.map((concept, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium"
                      >
                        {concept}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-gray-900 dark:text-white mb-2">
                    Study Notes:
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    onBlur={handleSaveNotes}
                    placeholder="Add your notes, questions, or reflections here..."
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 dark:text-white resize-none"
                    rows={4}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
