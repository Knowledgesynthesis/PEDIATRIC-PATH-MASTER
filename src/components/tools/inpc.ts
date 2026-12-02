/**
 * International Neuroblastoma Pathology Classification (Shimada 1999; Peuchmaur 2003).
 * Age in months; cut-points at 18 months (1.5 y) and 60 months (5 y).
 */
export type InpcCategory = 'nb' | 'gnb-intermixed' | 'gn' | 'gnb-nodular'
export type Grade = 'undifferentiated' | 'poorly' | 'differentiating'
export type Mki = 'low' | 'intermediate' | 'high'

export interface InpcResult {
  histology: 'Favorable' | 'Unfavorable'
  label: string
  reasons: string[]
}

export function classifyNeuroblastoma(ageMonths: number, grade: Grade, mki: Mki): InpcResult {
  const reasons: string[] = []
  const gradeName = { undifferentiated: 'undifferentiated', poorly: 'poorly differentiated', differentiating: 'differentiating' }[grade]
  const label = `Neuroblastoma (Schwannian stroma-poor), ${gradeName}, ${mki} MKI`
  if (grade === 'undifferentiated') {
    reasons.push('Undifferentiated neuroblastoma is unfavorable at any age.')
    return { histology: 'Unfavorable', label, reasons }
  }
  if (mki === 'high') {
    reasons.push('High MKI (>200 per 5,000 cells, >4%) is unfavorable at any age.')
    return { histology: 'Unfavorable', label, reasons }
  }
  if (ageMonths < 18) {
    reasons.push('Age < 18 months: poorly differentiated or differentiating with low or intermediate MKI is favorable.')
    return { histology: 'Favorable', label, reasons }
  }
  if (ageMonths < 60) {
    if (grade === 'differentiating' && mki === 'low') {
      reasons.push('Age 18 months to < 5 years: only differentiating tumors with low MKI are favorable.')
      return { histology: 'Favorable', label, reasons }
    }
    reasons.push(
      grade === 'poorly'
        ? 'Age 18 months to < 5 years: poorly differentiated tumors are unfavorable.'
        : 'Age 18 months to < 5 years: an intermediate MKI makes a differentiating tumor unfavorable.',
    )
    return { histology: 'Unfavorable', label, reasons }
  }
  reasons.push('Age ≥ 5 years: every Schwannian stroma-poor neuroblastoma is unfavorable.')
  return { histology: 'Unfavorable', label, reasons }
}

export function classifyInpc(category: InpcCategory, ageMonths: number, grade: Grade, mki: Mki): InpcResult {
  if (category === 'gnb-intermixed') {
    return {
      histology: 'Favorable',
      label: 'Ganglioneuroblastoma, intermixed (Schwannian stroma-rich)',
      reasons: ['>50% Schwannian stroma with microscopic, intermixed nests of neuroblasts: favorable regardless of age.'],
    }
  }
  if (category === 'gn') {
    return {
      histology: 'Favorable',
      label: 'Ganglioneuroma, maturing or mature (Schwannian stroma-dominant)',
      reasons: ['Stroma-dominant tumor without neuroblastic nests: favorable.'],
    }
  }
  const nodule = classifyNeuroblastoma(ageMonths, grade, mki)
  if (category === 'gnb-nodular') {
    return {
      histology: nodule.histology,
      label: `Ganglioneuroblastoma, nodular — ${nodule.histology.toLowerCase()} subset`,
      reasons: [
        'Composite tumor: grossly visible neuroblastoma nodule(s) within stroma-rich/dominant tissue. The nodule is graded with the neuroblastoma age-linked criteria.',
        ...nodule.reasons,
      ],
    }
  }
  return nodule
}
