'use client'

import { useRouter } from 'next/navigation'
import { BookOpen, Brain, Target, TrendingUp } from 'lucide-react'

export default function LandingPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold text-primary-600 dark:text-primary-400 mb-4">
            Self Study
          </h1>
          <p className="text-2xl text-gray-700 dark:text-gray-300 mb-8">
            AI-Powered Personalized Study Plans
          </p>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-12">
            Upload your PDF textbooks and notes, set your deadlines, and let AI create
            a customized study plan tailored just for you.
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => router.push('/dashboard')}
              className="px-8 py-4 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors text-lg"
            >
              Get Started Free
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          <FeatureCard
            icon={<BookOpen className="w-12 h-12" />}
            title="PDF Upload"
            description="Upload textbooks and notes in PDF format for AI analysis"
          />
          <FeatureCard
            icon={<Brain className="w-12 h-12" />}
            title="AI Analysis"
            description="Advanced AI extracts key concepts and creates summaries"
          />
          <FeatureCard
            icon={<Target className="w-12 h-12" />}
            title="Custom Goals"
            description="Set your own deadlines and get daily study targets"
          />
          <FeatureCard
            icon={<TrendingUp className="w-12 h-12" />}
            title="Track Progress"
            description="Monitor your performance with visual dashboards"
          />
        </div>
      </div>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
      <div className="text-primary-600 dark:text-primary-400 mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400">
        {description}
      </p>
    </div>
  )
}
