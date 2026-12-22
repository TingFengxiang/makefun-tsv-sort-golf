import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'

function normalizePart(part: string) {
  return part.replace(/^0+/, '') || '0'
}

function prepareRow(line: string) {
  const field = line.split('\t', 2)[1] ?? ''
  const parts = field.match(/\d+|\D/g) ?? []
  return { line, key: parts.map(normalizePart) }
}

function compareParts(left: string, right: string) {
  if (left === right) return 0
  if (left.length !== right.length && /^\d/.test(left) && /^\d/.test(right)) {
    return left.length - right.length
  }
  return left < right ? -1 : 1
}

function compareKeys(left: string[], right: string[]) {
  const shared = Math.min(left.length, right.length)
  for (let index = 0; index < shared; index++) {
    const order = compareParts(left[index], right[index])
    if (order !== 0) return order
  }
  return left.length - right.length
}

const inputName = readdirSync('/input')[0]
const outputName = inputName.replace(/\.in$/, '.out')
const lines = readFileSync('/input/' + inputName, 'utf8').split('\n')
const records = lines.slice(0, -1).map(prepareRow)
records.sort((first, second) => compareKeys(first.key, second.key))

mkdirSync('/output', { recursive: true })
const result = records.map(record => record.line).join('\n') + '\n'
writeFileSync('/output/' + outputName, result)
