import { useCallback } from 'react'
import { jsPDF } from 'jspdf'
import autoTable from 'jspdf-autotable'
import { PDF_DISCLAIMER } from '@/utils/pdf-disclaimer'
import { fetchDiaryEntries } from '@/api/diary.api'

export function usePdfExport() {
  const exportDiary = useCallback(async () => {
    const { data: entries } = await fetchDiaryEntries(1, '')

    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })

    doc.setFontSize(9)
    doc.setTextColor(120, 120, 120)
    doc.text(PDF_DISCLAIMER, 14, 15, { maxWidth: 182 })

    doc.setFontSize(18)
    doc.setTextColor(30, 30, 50)
    doc.text('Дневник мыслей', 14, 35)

    doc.setFontSize(10)
    doc.setTextColor(100, 100, 130)
    doc.text(`Экспорт: ${new Date().toLocaleDateString('ru-RU')}`, 14, 43)

    autoTable(doc, {
      startY: 50,
      head: [['Дата', 'Ситуация (A)', 'Мысль (B)', 'Эмоция', 'Сила', 'Альт. мысль (D)']],
      body: entries.map(e => [
        new Date(e.created_at).toLocaleDateString('ru-RU'),
        e.situation.slice(0, 80),
        e.automatic_thought.slice(0, 80),
        e.emotion,
        String(e.emotion_intensity),
        (e.balanced_thought ?? '—').slice(0, 80),
      ]),
      styles: { fontSize: 8, cellPadding: 3 },
      headStyles: { fillColor: [124, 106, 196] },
      alternateRowStyles: { fillColor: [245, 245, 250] },
    })

    doc.save(`antistress-diary-${new Date().toISOString().split('T')[0]}.pdf`)
  }, [])

  return { exportDiary }
}
