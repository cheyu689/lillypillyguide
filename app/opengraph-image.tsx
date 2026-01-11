import { ImageResponse } from 'next/og'

export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

export const dynamic = 'force-static'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 128,
          background: 'linear-gradient(to bottom right, #f0fdf4, #dcfce7)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#166534',
          fontWeight: 'bold',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <span>🌿</span>
          <span>Lilly Pilly Guide</span>
        </div>
        <div
          style={{
            fontSize: 48,
            marginTop: 40,
            color: '#166534',
            fontWeight: 'normal',
          }}
        >
          Care, Varieties & Problems
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
