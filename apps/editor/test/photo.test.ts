import sharp from 'sharp'
import { describe, expect, it } from 'vitest'
import { makeSizes } from '../src/server/media/photo'

const make = (w: number, h: number) => sharp({ create: { width: w, height: h, channels: 3, background: '#a63' } })
describe('photos on the server', () => {
  it('makes the store sizes, turned the right way, with location and camera data gone', async () => {
    const file = await make(1200, 800).withExif({ IFD0: { Make: 'SECRETCAM', Orientation: '6' }, IFD3: { GPSLatitude: '13/1 45/1 0/1', GPSLatitudeRef: 'N' } }).withMetadata({ orientation: 6 }).jpeg().toBuffer()
    expect((await sharp(file).metadata()).exif).toBeTruthy()
    const r = await makeSizes(file)
    expect([r.width, r.height]).toEqual([800, 1200])
    expect(r.files.map((f) => f.width)).toEqual([320, 640, 1080])
    for (const f of r.files) {
      const m = await sharp(f.data).metadata()
      expect([m.format, m.exif, m.xmp, m.iptc, m.orientation]).toEqual(['webp', undefined, undefined, undefined, undefined])
      expect(m.width).toBe(Math.min(f.width, 800))
      expect(f.data.toString('latin1')).not.toMatch(/SECRETCAM|GPS/)
    }
  })
  it('refuses what is not a photo, whatever it is called', async () => {
    const jpg = await make(500, 500).jpeg().toBuffer()
    const bad: [string, Buffer][] = [
      ['text', Buffer.from('<script>alert(1)</script>')], ['svg', Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><script>1</script></svg>')],
      ['gif', await make(90, 90).gif().toBuffer()], ['empty', Buffer.alloc(0)], ['half a photo', jpg.subarray(0, 700)], ['tiny', await make(10, 10).png().toBuffer()], ['very long', await make(2000, 60).png().toBuffer()],
    ]
    for (const [name, file] of bad) await expect(makeSizes(file), name).rejects.toMatchObject({ name: 'Error', status: expect.any(Number) })
  })
  it('refuses a small file that would unpack into a huge picture', async () => {
    const bomb = await make(9000, 9000).png({ compressionLevel: 9 }).toBuffer()
    expect(bomb.length).toBeLessThan(1_000_000)
    await expect(makeSizes(bomb)).rejects.toMatchObject({ code: 'not_a_photo' })
  })
})
