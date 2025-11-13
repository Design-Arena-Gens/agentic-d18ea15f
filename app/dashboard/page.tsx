'use client'

import { useState } from 'react'
import { Moon, Sun, Upload, BookOpen, Target, TrendingUp } from 'lucide-react'
import { useTheme } from '@/components/ThemeProvider'
import { useStudyStore } from '@/store/useStudyStore'
import UploadModal from '@/components/UploadModal'
import MaterialCard from '@/components/MaterialCard'
import StatsOverview from '@/components/StatsOverview'

export default function DashboardPage() {
  const { theme, toggleTheme } = useTheme()
  const { materials, plans } = useStudyStore()
  const [showUploadModal, setShowUploadModal] = useState(false)

  const activePlans = plans.filter(p => !p.completed).length
  const completedPlans = plans.filter(p => p.completed).length
  const totalMaterials = materials.length

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <nav className="bg-white dark:bg-slate-800 shadow-sm border-b border-gray-200 dark:border-slate-700">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary-600 dark:text-primary-400">
            Self Study
          </h1>
          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              ) : (
                <Sun className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              )}
            </button>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Dashboard
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Track your study progress and manage your materials
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <StatCard
            icon={<BookOpen className="w-8 h-8" />}
            label="Study Materials"
            value={totalMaterials}
            color="blue"
          />
          <StatCard
            icon={<Target className="w-8 h-8" />}
            label="Active Plans"
            value={activePlans}
            color="green"
          />
          <StatCard
            icon={<TrendingUp className="w-8 h-8" />}
            label="Completed"
            value={completedPlans}
            color="purple"
          />
        </div>

        <StatsOverview />

        <div className="mb-6 flex justify-between items-center">
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
            My Study Materials
          </h3>
          <button
            onClick={() => setShowUploadModal(true)}
            className="flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-semibold"
          >
            <Upload className="w-5 h-5" />
            Upload PDF
          </button>
        </div>

        {materials.length === 0 ? (
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-12 text-center">
            <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No study materials yet
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Upload your first PDF to get started with AI-powered study plans
            </p>
            <button
              onClick={() => setShowUploadModal(true)}
              className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-semibold"
            >
              Upload Your First PDF
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {materials.map((material) => (
              <MaterialCard key={material.id} material={material} />
            ))}
          </div>
        )}
      </main>

      {showUploadModal && (
        <UploadModal onClose={() => setShowUploadModal(false)} />
      )}
    </div>
  )
}

function StatCard({
  icon,
  label,
  value,
  color
}: {
  icon: React.ReactNode
  label: string
  value: number
  color: 'blue' | 'green' | 'purple'
}) {
  const colors = {
    blue: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
    green: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
    purple: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-6">
      <div className={`inline-flex p-3 rounded-lg ${colors[color]} mb-4`}>
        {icon}
      </div>
      <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">{label}</p>
      <p className="text-3xl font-bold text-gray-900 dark:text-white">{value}</p>
    </div>
  )
}
