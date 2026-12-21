// PromptPay (Thai QR payment) payload builder. EMVCo merchant-presented QR with a CRC16-CCITT checksum.
// Pure functions, no dependencies. The QR picture is drawn by storefront/PromptPayQR.tsx.

/** CRC16-CCITT (poly 0x1021, init 0xFFFF), returned as 4 upper-case hex characters. */
export function crc16(s: string): string {
  let crc = 0xffff
  for (let i = 0; i < s.length; i++) {
    crc ^= s.charCodeAt(i) << 8
    for (let b = 0; b < 8; b++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff
  }
  return crc.toString(16).toUpperCase().padStart(4, '0')
}

const tlv = (id: string, value: string) => id + String(value.length).padStart(2, '0') + value

/** Kind of PromptPay id: 9–10 digit phone (0812345678), 13-digit national / tax id, 15-digit e-wallet id. */
export function promptpayKind(target: string): 'phone' | 'national' | 'ewallet' | null {
  const d = target.replace(/\D/g, '')
  if (d.length === 10 || d.length === 9 || (d.length === 11 && d.startsWith('66'))) return 'phone'
  if (d.length === 13) return 'national'
  if (d.length === 15) return 'ewallet'
  return null
}

/** Phone → 0066 + number without the leading 0 (13 digits), as PromptPay expects. */
function normalise(target: string): { sub: string; value: string } | null {
  const d = target.replace(/\D/g, '')
  switch (promptpayKind(target)) {
    case 'phone': {
      const local = d.startsWith('66') && d.length === 11 ? d.slice(2) : d.replace(/^0/, '')
      return { sub: '01', value: '0066' + local }
    }
    case 'national': return { sub: '02', value: d }
    case 'ewallet': return { sub: '03', value: d }
    default: return null
  }
}

/** Build the text inside a PromptPay QR. With an amount the QR is single-use ("dynamic", 12); without it is static (11). */
export function promptpayPayload(target: string, amount?: number): string {
  const n = normalise(target)
  if (!n) throw new Error('Invalid PromptPay id')
  const account = tlv('00', 'A000000677010111') + tlv(n.sub, n.value)
  const fields = [
    tlv('00', '01'),
    tlv('01', amount != null ? '12' : '11'),
    tlv('29', account),
    tlv('53', '764'), // THB
    amount != null ? tlv('54', amount.toFixed(2)) : '',
    tlv('58', 'TH'),
  ].join('')
  const body = fields + '6304'
  return body + crc16(body)
}
