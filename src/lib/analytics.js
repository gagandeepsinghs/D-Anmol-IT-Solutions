export function initializeAnalytics() {
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID
  if (!measurementId || typeof window === 'undefined') return

  window.dataLayer = window.dataLayer || []
  window.gtag = window.gtag || function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', measurementId, {
    anonymize_ip: true,
  })

  const loadAnalytics = () => {
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`
    document.head.append(script)
  }
  const scheduleAnalytics = () => {
    if (window.requestIdleCallback) {
      window.requestIdleCallback(loadAnalytics, { timeout: 5000 })
    } else {
      window.setTimeout(loadAnalytics, 1500)
    }
  }
  if (document.readyState === 'complete') scheduleAnalytics()
  else window.addEventListener('load', scheduleAnalytics, { once: true })

  window.addEventListener('course-enquiry-submitted', (event) => {
    window.gtag('event', 'generate_lead', {
      lead_source: 'website',
      form_type: event.detail?.formType || 'enquiry',
      course_name: event.detail?.course || '',
    })
  })
}
