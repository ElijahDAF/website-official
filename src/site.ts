/** Profile URLs */
export const GITHUB_URL = ''
export const LINKEDIN_URL = 'https://www.linkedin.com/in/elijahferns'

const LINKEDIN_FALLBACK = 'https://www.linkedin.com/'

export function getLinkedInHref(): string {
  return LINKEDIN_URL || LINKEDIN_FALLBACK
}
