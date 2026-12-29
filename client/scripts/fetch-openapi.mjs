// Downloads the API contract from a running API (Development mode exposes Swagger).
// Usage: npm run api:spec   (API_URL defaults to http://localhost:5000)
import { writeFile } from 'node:fs/promises'

const apiUrl = process.env.API_URL ?? 'http://localhost:5000'
const response = await fetch(`${apiUrl}/swagger/v1/swagger.json`)
if (!response.ok) throw new Error(`Could not fetch the OpenAPI spec from ${apiUrl} (${response.status}).`)
await writeFile(new URL('../openapi.json', import.meta.url), `${JSON.stringify(await response.json(), null, 2)}\n`)
console.log(`openapi.json updated from ${apiUrl}`)
