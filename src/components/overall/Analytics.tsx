import Script from "next/script"

// Umami. Renders nothing until both values are set at build.
export function Analytics() {
  const url = process.env.NEXT_PUBLIC_UMAMI_URL
  const websiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID
  if (!url || !websiteId) return null

  return (
    <Script
      src={`${url}/script.js`}
      data-website-id={websiteId}
      data-exclude-search="true"
      strategy="afterInteractive"
    />
  )
}
