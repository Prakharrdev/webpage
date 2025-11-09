import { ImageResponse } from 'next/og';

// Image metadata
export const alt = 'SIGBED ACM - Special Interest Group on Embedded Systems';
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

// Image generation (same as opengraph-image)
export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#000',
          backgroundImage: 'radial-gradient(circle at 25px 25px, rgba(167, 139, 250, 0.15) 2%, transparent 0%), radial-gradient(circle at 75px 75px, rgba(240, 171, 252, 0.15) 2%, transparent 0%)',
          backgroundSize: '100px 100px',
        }}
      >
        {/* Gradient Overlay */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.3) 0%, rgba(236, 72, 153, 0.3) 100%)',
            opacity: 0.4,
          }}
        />

        {/* Content Container */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '80px',
            zIndex: 10,
          }}
        >
          {/* Logo SVG */}
          <div
            style={{
              display: 'flex',
              marginBottom: '40px',
            }}
          >
            <svg
              width="180"
              height="180"
              viewBox="0 0 200 200"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="200" height="200" fill="url('#gradient')" />
              <defs>
                <linearGradient id="gradient" gradientTransform="rotate(104 0.5 0.5)">
                  <stop offset="0%" stopColor="#a78bfa" />
                  <stop offset="100%" stopColor="#f0abfc" />
                </linearGradient>
              </defs>
              <g>
                <g
                  fill="#fcfbf3"
                  transform="matrix(4.186236656824892,0,0,4.186236656824892,10.121772419267856,129.76839934861744)"
                  stroke="#a78bfa"
                  strokeWidth="0"
                >
                  <path d="M9.98 0L9.15-2.66L4.45-2.66L3.63 0L-0.03 0L5.19-14.22L8.41-14.22L13.66 0L9.98 0ZM6.80-10.23L5.27-5.30L8.33-5.30L6.80-10.23ZM22.59-4.81L26.00-4.81Q25.93-3.33 25.20-2.19Q24.46-1.05 23.14-0.43Q21.82 0.20 20.12 0.20L20.12 0.20Q17.31 0.20 15.70-1.63Q14.09-3.46 14.09-6.79L14.09-6.79L14.09-7.49Q14.09-9.58 14.82-11.15Q15.55-12.71 16.91-13.57Q18.28-14.42 20.08-14.42L20.08-14.42Q22.67-14.42 24.24-13.06Q25.81-11.70 26.03-9.31L26.03-9.31L22.61-9.31Q22.57-10.61 21.95-11.17Q21.34-11.74 20.08-11.74L20.08-11.74Q18.80-11.74 18.20-10.78Q17.61-9.82 17.58-7.72L17.58-7.72L17.58-6.72Q17.58-4.44 18.15-3.47Q18.72-2.49 20.12-2.49L20.12-2.49Q21.30-2.49 21.92-3.05Q22.55-3.60 22.59-4.81L22.59-4.81ZM27.62-14.22L32.12-14.22L35.29-4.33L38.46-14.22L42.97-14.22L42.97 0L39.53 0L39.53-3.32L39.86-10.12L36.43 0L34.16 0L30.71-10.13L31.04-3.32L31.04 0L27.62 0L27.62-14.22Z" />
                </g>
              </g>
            </svg>
          </div>

          {/* Main Title */}
          <div
            style={{
              display: 'flex',
              fontSize: '80px',
              fontWeight: 900,
              background: 'linear-gradient(90deg, #a78bfa 0%, #f0abfc 50%, #c084fc 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              letterSpacing: '-0.05em',
              marginBottom: '20px',
            }}
          >
            SIGBED
          </div>

          {/* Subtitle */}
          <div
            style={{
              display: 'flex',
              fontSize: '32px',
              fontWeight: 700,
              color: '#c084fc',
              marginBottom: '12px',
              letterSpacing: '0.02em',
            }}
          >
            ACM Special Interest Group
          </div>

          {/* Tagline */}
          <div
            style={{
              display: 'flex',
              fontSize: '36px',
              fontWeight: 600,
              background: 'linear-gradient(90deg, #22d3ee 0%, #a78bfa 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              marginBottom: '40px',
            }}
          >
            Embedded Systems
          </div>

          {/* Description */}
          <div
            style={{
              display: 'flex',
              fontSize: '24px',
              color: 'rgba(255, 255, 255, 0.7)',
              fontWeight: 300,
              marginBottom: '20px',
            }}
          >
            Pioneering Innovation in Embedded Computing
          </div>

          {/* Divider */}
          <div
            style={{
              display: 'flex',
              width: '400px',
              height: '2px',
              background: 'linear-gradient(90deg, transparent 0%, #a78bfa 50%, transparent 100%)',
              marginBottom: '20px',
            }}
          />

          {/* Footer */}
          <div
            style={{
              display: 'flex',
              fontSize: '18px',
              color: 'rgba(255, 255, 255, 0.5)',
              fontWeight: 400,
              letterSpacing: '0.1em',
            }}
          >
            MANIPAL UNIVERSITY JAIPUR
          </div>
        </div>

        {/* Corner Accent */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: '300px',
            height: '300px',
            background: 'radial-gradient(circle at top right, rgba(167, 139, 250, 0.3) 0%, transparent 70%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '300px',
            height: '300px',
            background: 'radial-gradient(circle at bottom left, rgba(240, 171, 252, 0.3) 0%, transparent 70%)',
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
