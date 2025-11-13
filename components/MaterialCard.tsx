'use client'

import { BookOpen, Calendar, Trash2 } from 'lucide-react'
import { StudyMaterial, useStudyStore } from '@/store/useStudyStore'
import { useRouter } from 'next/navigation'
import { format } from 'date-fns'

export default function MaterialCard({ material }: { material: StudyMaterial }) {
  const router = useRouter()
  const { deleteMaterial, getPlansByMaterialId } = useStudyStore()
  const plans = getPlansByMaterialId(material.id)

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (confirm('Are you sure you want to delete this material and all associated plans?')) {
      deleteMaterial(material.id)
    }
  }

  return (
    <div
      onClick={() => router.push(`/material/${material.id}`)}
      className="bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-xl transition-all cursor-pointer p-6 border border-gray-200 dark:border-slate-700"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-start gap-3 flex-1">
          <div className="p-2 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
            <BookOpen className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1 truncate">
              {material.title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
              {material.fileName}
            </p>
          </div>
        </div>
        <button
          onClick={handleDelete}
          className="p-2 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
        >
          <Trash2 className="w-5 h-5 text-red-600 dark:text-red-400" />
        </button>
      </div>

      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
        {material.summary}
      </p>

      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-4">
        <Calendar className="w-4 h-4" />
        <span>Uploaded {format(new Date(material.uploadDate), 'MMM d, yyyy')}</span>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {material.keyConcepts.slice(0, 3).map((concept, index) => (
          <span
            key={index}
            className="px-3 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-xs font-medium"
          >
            {concept}
          </span>
        ))}
        {material.keyConcepts.length > 3 && (
          <span className="px-3 py-1 bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-400 rounded-full text-xs font-medium">
            +{material.keyConcepts.length - 3} more
          </span>
        )}
      </div>

      <div className="pt-4 border-t border-gray-200 dark:border-slate-700">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {plans.length} study {plans.length === 1 ? 'plan' : 'plans'}
        </p>
      </div>
    </div>
  )
}
