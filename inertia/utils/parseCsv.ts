
  // CSV parsing helper
export default function parseCSV(csv: string) {
    const lines = csv.trim().split(/\r?\n/)
    const headers = lines[0].split(',').map(h => h.trim())
    return lines.slice(1).map(line => {
      const values = line.split(',').map(v => v.trim())
      const obj: any = {}
      headers.forEach((h, i) => {
        obj[
          h
            .replace(/\s+/g, '')
            .replace(/([A-Z])/g, '_$1')
            .toLowerCase()
        ] = values[i] || ''
      })
      obj.id = Date.now() + Math.random()
      obj.addedDate = new Date().toISOString().split('T')[0]
      obj.status = 'pending'
      return obj
    })
  }