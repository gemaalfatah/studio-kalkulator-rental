import { ImageResponse } from 'next/og'

// Route segment config
export const runtime = 'edge'

// Image metadata
export const size = {
  width: 32,
  height: 32,
}
export const contentType = 'image/png'

// Image generation
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 24,
          background: 'hsl(220 40% 10%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '6px'
        }}
      >
        <img
          src="https://iili.io/f0Voqs1.png"
          alt="EUC RENTAL TIMER Logo"
          width={32}
          height={32}
        />
      </div>
    ),
    {
      ...size,
    }
  )
}
