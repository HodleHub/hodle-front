import fs from 'fs'
import path from 'path'
import { expect, it } from 'vitest'

const offlineSandbox = /app-sandbox\.hodle\.com\.br|sandbox-api\.hodle\.com\.br|docs\.hodle\.com\.br\/docs\/sandbox|\$\{(?:docsUrl|DOCS_URL)\}\/docs\/sandbox|hodle_test_/
const publishedRoots = ['src', 'public']
const textFile = /\.(?:ts|tsx|mdx|txt|html|mjs|json)$/

const listPublishedFiles = ({ root }: { root: string }): string[] =>
  fs
    .readdirSync(path.join(process.cwd(), root), { recursive: true, encoding: 'utf8' })
    .filter((file) => textFile.test(file) && !file.includes('.spec.'))
    .map((file) => path.join(root, file))

it('never sends a visitor, a crawler or a code sample to the offline sandbox', () => {
  const files = publishedRoots.flatMap((root) => listPublishedFiles({ root }))
  const offending = files.filter((file) => offlineSandbox.test(fs.readFileSync(path.join(process.cwd(), file), 'utf8')))

  expect(files.length).toBeGreaterThan(100)
  expect(offending).toEqual([])
})
