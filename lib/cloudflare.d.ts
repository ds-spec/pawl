/* Just enough of the Workers types for lib/waitlist-d1.ts, which only the Cloudflare build compiles */
declare module 'cloudflare:workers' {
  export const env: unknown
}
interface D1Statement {
  bind(...values: unknown[]): D1Statement
  first<T>(): Promise<T | null>
  run(): Promise<unknown>
}
interface D1Database {
  prepare(query: string): D1Statement
}
