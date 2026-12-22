/**
 * Extracts the domain name from a URL by removing protocol and trailing slashes
 * @param url - The URL to extract domain from
 * @returns The clean domain name without protocol or trailing slashes
 * @example
 * extractDomain('https://www.example.com/') // returns 'www.example.com'
 * extractDomain('http://example.com/path') // returns 'example.com'
 */
export function extractDomain(url: string): string {
  if (!url) return '';

  // Remove protocol (http:// or https://)
  let domain = url.replace(/^https?:\/\//, '');

  // Remove trailing slashes
  domain = domain.replace(/\/+$/, '');

  // Remove any path or query parameters after the domain
  domain = domain.split('/')[0];

  return domain;
}

/**
 * Formats a date string from 'YYYY-MM-DD' to 'MM/YYYY' format
 * @param dateString - The date string in 'YYYY-MM-DD' format
 * @returns The formatted date string in 'MM/YYYY' format
 */
export function formatDateForDisplay(dateString: string): string {
  const date = new Date(dateString);
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear();
  return `${month}/${year}`;
}
