import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type StudyMaterial = {
  id: string
  title: string
  fileName: string
  uploadDate: string
  summary: string
  keyConcepts: string[]
  totalPages?: number
}

export type StudyPlan = {
  id: string
  materialId: string
  title: string
  startDate: string
  endDate: string
  totalDays: number
  dailyGoals: DailyGoal[]
  completed: boolean
}

export type DailyGoal = {
  day: number
  date: string
  content: string
  concepts: string[]
  completed: boolean
  notes?: string
}

type StudyState = {
  materials: StudyMaterial[]
  plans: StudyPlan[]
  addMaterial: (material: StudyMaterial) => void
  addPlan: (plan: StudyPlan) => void
  updateDailyGoal: (planId: string, day: number, completed: boolean, notes?: string) => void
  deleteMaterial: (id: string) => void
  deletePlan: (id: string) => void
  getMaterialById: (id: string) => StudyMaterial | undefined
  getPlansByMaterialId: (materialId: string) => StudyPlan[]
}

export const useStudyStore = create<StudyState>()(
  persist(
    (set, get) => ({
      materials: [],
      plans: [],

      addMaterial: (material) =>
        set((state) => ({ materials: [...state.materials, material] })),

      addPlan: (plan) =>
        set((state) => ({ plans: [...state.plans, plan] })),

      updateDailyGoal: (planId, day, completed, notes) =>
        set((state) => ({
          plans: state.plans.map((plan) => {
            if (plan.id === planId) {
              const updatedGoals = plan.dailyGoals.map((goal) =>
                goal.day === day ? { ...goal, completed, notes } : goal
              )
              const allCompleted = updatedGoals.every((g) => g.completed)
              return { ...plan, dailyGoals: updatedGoals, completed: allCompleted }
            }
            return plan
          }),
        })),

      deleteMaterial: (id) =>
        set((state) => ({
          materials: state.materials.filter((m) => m.id !== id),
          plans: state.plans.filter((p) => p.materialId !== id),
        })),

      deletePlan: (id) =>
        set((state) => ({
          plans: state.plans.filter((p) => p.id !== id),
        })),

      getMaterialById: (id) => get().materials.find((m) => m.id === id),

      getPlansByMaterialId: (materialId) =>
        get().plans.filter((p) => p.materialId === materialId),
    }),
    {
      name: 'study-storage',
    }
  )
)
