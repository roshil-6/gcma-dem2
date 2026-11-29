import { NextRequest, NextResponse } from 'next/server'
import { saveSubmission } from '@/lib/submissions'
import { responseFromSubmissionSaveError } from '@/lib/submission-api-errors'

const REQUIRED = ['fullName', 'dateOfBirth', 'gender', 'mobile', 'address', 'category', 'qualification', 'institution'] as const
const MINOR_CATEGORIES = ['Student (14 - 21 Years)', 'Student (10 - 13 Years)']

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const data: Record<string, any> = {}
    formData.forEach((value, key) => {
      data[key] = value.toString().trim()
    })

    const missing = REQUIRED.filter((k) => !data[k])
    if (missing.length) {
      return NextResponse.json(
        { success: false, message: `Please fill in: ${missing.join(', ')}` },
        { status: 400 }
      )
    }
    if (data.agreeRules !== 'yes' || data.agreeDeclaration !== 'yes') {
      return NextResponse.json(
        { success: false, message: 'Please accept the rules and the member declaration.' },
        { status: 400 }
      )
    }

    const dob = new Date(data.dateOfBirth)
    const age = Number.isNaN(dob.getTime())
      ? null
      : Math.floor((Date.now() - dob.getTime()) / (365.25 * 24 * 3600 * 1000))
    const needsGuardian = age !== null ? age < 18 : MINOR_CATEGORIES.includes(data.category)
    if (needsGuardian && (!data.guardianName || data.guardianConsent !== 'yes')) {
      return NextResponse.json(
        { success: false, message: 'Applicants under 18 need a parent/guardian name and consent.' },
        { status: 400 }
      )
    }

    data.age = age
    data.declarationAcceptedAt = new Date().toISOString()

    const submission = await saveSubmission('volunteer-membership', data)
    return NextResponse.json({
      success: true,
      message: 'Membership registration submitted successfully',
      id: submission.id,
    })
  } catch (error) {
    return responseFromSubmissionSaveError(error, 'Failed to submit membership registration')
  }
}
