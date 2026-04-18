/**
 * POST /api/generate-video
 * Body: { prompt: string, duration?: 5 | 10, resolution?: '720p' | '1080p' }
 *
 * Calls Higgsfield Seedance 2.0 to generate a video.
 * Returns { jobId, status } immediately.
 * Poll GET /api/generate-video?jobId=xxx for completion.
 */
export async function POST(request: Request) {
  const { prompt, duration = 5, resolution = '1080p' } = await request.json()

  if (!prompt) return Response.json({ error: 'prompt required' }, { status: 400 })

  const higgsfieldKey = process.env.HIGGSFIELD_API_KEY
  if (!higgsfieldKey) return Response.json({ error: 'HIGGSFIELD_API_KEY not set' }, { status: 500 })

  const res = await fetch('https://api.higgsfield.ai/v1/video/generate', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${higgsfieldKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'seedance-2-0',
      prompt,
      duration,
      resolution,
      aspect_ratio: '16:9',
    }),
  })

  if (!res.ok) {
    const err = await res.text()
    return Response.json({ error: err }, { status: res.status })
  }

  const data = await res.json()
  return Response.json({ jobId: data.id, status: data.status })
}

/**
 * GET /api/generate-video?jobId=xxx
 * Poll for video generation status.
 * Returns { status, videoUrl? }
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const jobId = searchParams.get('jobId')
  if (!jobId) return Response.json({ error: 'jobId required' }, { status: 400 })

  const res = await fetch(`https://api.higgsfield.ai/v1/video/${jobId}`, {
    headers: { 'Authorization': `Bearer ${process.env.HIGGSFIELD_API_KEY}` },
  })

  const data = await res.json()
  return Response.json({
    status:   data.status,
    videoUrl: data.output?.url ?? null,
    progress: data.progress ?? null,
  })
}
