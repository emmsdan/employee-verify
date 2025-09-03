import { DateTime } from 'luxon'
import AiAuditLog from '#models/ai_audit_log'

export default class AiService {
  static async riskScore(employeeId: number, context: any) {
    // Integrate with Google Gemini API (or fallback to stub if not configured)
    let score = 'medium'
    let suggestion = 'Alert HR, schedule performance check.'
    try {
      const apiKey = process.env.GEMINI_API_KEY
      if (apiKey) {
        const prompt = `Employee Risk Assessment:\nContext: ${JSON.stringify(context)}\nProvide a risk score (low, medium, high) and a short suggestion for HR.`
        const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=' + apiKey, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.2, maxOutputTokens: 128 }
          })
        })
        if (res.ok) {
          const data: any = await res.json()
          if (data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts[0]) {
            const text = data.candidates[0].content.parts[0].text || ''
            // Parse response: expect e.g. "Risk: high\nSuggestion: ..."
            const riskMatch = text.match(/risk\s*[:\-]?\s*(low|medium|high)/i)
            const suggMatch = text.match(/suggestion\s*[:\-]?\s*(.+)/i)
            if (riskMatch) score = riskMatch[1].toLowerCase()
            if (suggMatch) suggestion = suggMatch[1].trim()
          }
        }
      }
    } catch (e) {
      // fallback to stub
    }
    await AiAuditLog.create({
      employeeId,
      context,
      score,
      suggestion,
      createdAt: DateTime.now(),
    })
    return { score, suggestion }
  }

  static async aggregateInsights() {
    // TODO: Aggregate AI insights for admin dashboard
    return {
      total: 100,
      highRisk: 5,
      mediumRisk: 20,
      lowRisk: 75,
    }
  }
}
