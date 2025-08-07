"use client"

import { useLanguage } from "@/contexts/language-context"
import { useUser } from "@/contexts/user-context"
import DashboardLayout from "@/components/dashboard-layout"
import { AIChatbot } from "@/components/ai-chatbot"

export default function ChatbotPage() {
  const { t } = useLanguage()
  const { user } = useUser()

  return (
    <DashboardLayout>
      <div className="container mx-auto p-4 md:p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white">{t("AI Learning Assistant")}</h1>
            <p className="text-zinc-400">
              {t("Ask questions, solve math problems, or find information from Wikipedia")}
            </p>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="w-full max-w-2xl">
            <AIChatbot />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
