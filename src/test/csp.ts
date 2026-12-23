import staticWebAppConfigJson from '../../public/staticwebapp.config.json?raw';

/** The sources one CSP directive allows, e.g. `frame-src`. */
export function cspSources(directive: string): string[] {
  const config = JSON.parse(staticWebAppConfigJson) as { globalHeaders: Record<string, string> };
  const policy = config.globalHeaders['Content-Security-Policy'];
  const entry = policy
    .split(';')
    .map(part => part.trim().split(/\s+/))
    .find(([name]) => name === directive);
  return entry?.slice(1) ?? [];
}
