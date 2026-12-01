const sqlTokenPattern = /(--[^\n]*|'(?:''|[^'])*'|"(?:""|[^"])*"|\b(?:COUNT|DATE_TRUNC|NOW|COALESCE|MIN|MAX|SUM|AVG|SELECT|FROM|WHERE|WITH|AS|JOIN|LEFT|RIGHT|INNER|OUTER|ON|AND|OR|NOT|NULL|IS|DISTINCT|FILTER|EXISTS|ORDER|BY|GROUP|HAVING|LIMIT|UNION|ALL|VALUES|INTERVAL|TIMESTAMP|DATE|TIME|ZONE|AT|CASE|WHEN|THEN|ELSE|END|TRUE|FALSE|ASC|DESC|IN|BETWEEN)\b|\b\d+(?:\.\d+)?\b)/gi

const functions = new Set(['COUNT', 'DATE_TRUNC', 'NOW', 'COALESCE', 'MIN', 'MAX', 'SUM', 'AVG'])
const keywords = new Set(['SELECT', 'FROM', 'WHERE', 'WITH', 'AS', 'JOIN', 'LEFT', 'RIGHT', 'INNER', 'OUTER', 'ON', 'AND', 'OR', 'NOT', 'NULL', 'IS', 'DISTINCT', 'FILTER', 'EXISTS', 'ORDER', 'BY', 'GROUP', 'HAVING', 'LIMIT', 'UNION', 'ALL', 'VALUES', 'INTERVAL', 'TIMESTAMP', 'DATE', 'TIME', 'ZONE', 'AT', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END', 'TRUE', 'FALSE', 'ASC', 'DESC', 'IN', 'BETWEEN'])

export default function SqlCode({ code }: { code: string }) {
  return (
    <code>
      {code.split(sqlTokenPattern).map((part, index) => {
        if (!part) return null

        let color = ''
        if (part.startsWith('--')) color = 'text-[#6a9955]'
        else if (part.startsWith("'")) color = 'text-[#ce9178]'
        else if (part.startsWith('"')) color = 'text-[#9cdcfe]'
        else if (/^\d/.test(part)) color = 'text-[#b5cea8]'
        else if (functions.has(part.toUpperCase())) color = 'text-[#dcdcaa]'
        else if (keywords.has(part.toUpperCase())) color = 'text-[#c586c0]'

        return color ? <span key={index} className={color}>{part}</span> : part
      })}
    </code>
  )
}
