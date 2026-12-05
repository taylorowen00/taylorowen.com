'use client'

import { useState } from 'react'

type Video =
  | { id: string; title: string }
  | { src: string; poster: string; title: string }

const videos: Video[] = [
  { id: 'rTCXS_D1Hdk', title: 'The New AI Moment We\u2019re In (The Decibel)' },
  { id: 'FDiva6bQZT0', title: 'Taylor Lorenz on the Dark Money Buying Your Social Feed' },
  { id: 'pUjolKX4Ps0', title: 'Why Does AI Sound So Much Like Religion? (Greg Epstein)' },
  { id: 'y35V5ACMfS4', title: 'Demis Hassabis Wanted to Solve Intelligence. Then Came ChatGPT. (Sebastian Mallaby)' },
  { id: 'GJo6oWrTTmc', title: 'Can You Really Teach a Robot Empathy? This Roboticist Says Yes. (Angelica Lim)' },
  { id: 'tDc6BgubrGk', title: 'Age Gates & AI: Minister Marc Miller on The Safe Social Media Act' },
  { id: 'IpH9L3QfkMw', title: 'Canada\u2019s AI Minister to Big Tech: \u2018We Won\u2019t Be a Digital Colony\u2019 (Evan Solomon)' },
  { id: 'tcM1MZvnC1A', title: 'We Can Now Bet on Almost Anything. Should We? (James Surowiecki)' },
  { id: '1q0cfKnPups', title: 'Social Media Bans Are Wildly Popular. They Might Also Be a Mistake. (Candice Odgers)' },
  { src: '/videos/power-and-politics-interview.mp4', poster: '/images/power-and-politics-interview.jpg', title: 'Canada Now Has an AI Adoption Strategy. It Still Needs a Governance One. (Power & Politics)' },
  { id: 'Xt3wQ6T9Hoo', title: 'Animals are Talking to Each Other. Can AI Help Us Understand Them? (Aza Raskin)' },
  { id: '8o3vBLdYEAY', title: 'Does 21st Century Politics Still Need Politicians? (H\u00e9l\u00e8ne Landemore & Peter MacLeod)' },
  { id: 'jyFTvYPF1c0', title: 'Michael Pollan Says AI Isn\u2019t Conscious \u2013 But Plants Might Be' },
  { id: 'cYKedsNmE4s', title: 'Why Did We Stop Talking About The AI Apocalypse? (Nate Soares)' },
  { id: 'vd0l1OpQiMo', title: 'When Did Common Sense AI Policy Become Radical? (Alondra Nelson)' },
  { id: 'VPhfSnJUt6c', title: 'In the Wake of Tumbler Ridge, Can We Trade Privacy for Safety? (Meredith Whittaker)' },
  { id: 'QB7KrTbI-i4', title: 'Canadians Don\u2019t Trust AI. Here\u2019s How to Fix That.' },
  { id: 'nTtL7EdMRsg', title: 'The Future According to Gen Z (Ava Smithing and Sneha Revanur)' },
  { id: 'ARimWI_2AOM', title: 'Bonus: Inside the New Social Media Platform for AI Agents (Derek Ruths)' },
  { id: 'TQmqSjtzoCE', title: 'Four Predictions on How AI Will Transform Your World This Year' },
  { id: 'Q72flbyc2yQ', title: 'Could an Alternative AI Save Us From a Bubble? (Gary Marcus)' },
  { id: 'ORTbtScn6w8', title: 'AI Music is Everywhere. Is it Legal? (Ed Newton Rex)' },
  { id: 'hTXhkBLc1TQ', title: 'Jim Balsillie: \u2018Canada\u2019s Problem Isn\u2019t Trump. Canada\u2019s Problem Is Canada\u2019' },
  { id: 'enuvdNBK4ww', title: 'Taylor Owen from McGill\u2019s Centre for Media, Tech & Democracy | Get Fact' },
  { id: 'unXIcU_sqRU', title: 'Is China Winning the Technological Arms Race? (Keyu Jin)' },
  { id: '2IZkTnsFiVo', title: 'The Man Behind the World\u2019s Most Coveted Microchip (Stephen Witt)' },
  { id: 'g9EZ3mXFGzI', title: 'Can AI Lead Us to the Good Life? (Rutger Bregman)' },
  { id: '7gWHRbW-8xo', title: 'Geoffrey Hinton vs. The End of the World' },
  { id: 'm2HL0SlTNvs', title: 'How Disinformation is Threatening Canada\u2019s Democracy' },
  { id: 'saLx5fEccdA', title: 'How Can We Keep Kids Safe Online in the Age of AI?' },
  { id: 'LZcLEOCmmNE', title: 'Gary Marcus Makes the Strongest Case Yet That AI Is a Bubble' },
  { id: 'dy01VVCeBLw', title: 'Wikipedia Won Our Trust. Can We Use That Model Everywhere? (Jimmy Wales)' },
  { id: 'Obe22Rr29RE', title: 'How to Survive the \u201CBroligarchy\u201D (Carole Cadwalladr)' },
  { id: 'G2I7ynjiCAU', title: 'AI is Upending Higher Education. Is That a Bad Thing? (Niall Ferguson & Connor Grennan)' },
  { id: 'Ipe6udE0eEE', title: 'Are Canadian Voters Vulnerable to Online Disinformation? | The Agenda' },
  { id: 'zMgHfWGXzQc', title: 'Canada\u2019s (Dis)information Crisis: 3 Major Threats Going Into the 45th Federal Election' },
  { id: 'v1MuQP_ag2g', title: 'The Future of Digital Media with Douglas Rushkoff' },
  { id: '9dJlPReG9Xw', title: 'Evaluating the state of the Platform Governance agenda' },
  { id: 'MtldO1A0uI0', title: 'A New Era for Conspiracy Theories in Canada?' },
  { id: 'CXFBCrvz2lE', title: 'Is Facebook a threat to democracy?' },
  { id: 'UqGPW14RSBE', title: 'Governing Big Tech in Canada' },
  { id: 'jgEXxdUjdbA', title: 'Munk Debate Podcast on Big Tech' },
  { id: 'WHX9ainF4eQ', title: 'Think 2030: Social Media as a force for good' },
  { id: '0ZXtfFRpAzs', title: 'CPAC interview about Christchurch call' },
  { id: 'QCmYhHV1VmQ', title: 'Why is Everyone Mad at Tech\u2026and what to do about it' },
  { id: 'tFgLIOlb5u8', title: 'Why Fake News Matters For Democracy' },
  { id: 'VLVff8Y8dHo', title: 'Behind the screens: Who Decodes what I view online' },
  { id: 'wTQmuTZmDOc', title: 'Ungoverned Space: How Surveillance Capitalism and AI Undermine Democracy' },
]

function VideoCard({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false)

  if ('src' in video) {
    return (
      <div>
        <div style={{
          position: 'relative',
          paddingBottom: '56.25%',
          height: 0,
          overflow: 'hidden',
          borderRadius: '8px',
          background: '#000',
        }}>
          <video
            controls
            preload="metadata"
            poster={video.poster}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              border: 'none',
            }}
          >
            <source src={video.src} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        <h3 style={{
          fontSize: '14px',
          fontFamily: 'var(--font-body)',
          color: 'var(--color-text)',
          marginTop: '12px',
          lineHeight: 1.4,
        }}>
          {video.title}
        </h3>
      </div>
    )
  }

  if (playing) {
    return (
      <div>
        <div style={{
          position: 'relative',
          paddingBottom: '56.25%',
          height: 0,
          overflow: 'hidden',
          borderRadius: '8px',
        }}>
          <iframe
            src={`https://www.youtube.com/embed/${video.id}?autoplay=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              border: 'none',
            }}
          />
        </div>
        <h3 style={{
          fontSize: '14px',
          fontFamily: 'var(--font-body)',
          color: 'var(--color-text)',
          marginTop: '12px',
          lineHeight: 1.4,
        }}>
          {video.title}
        </h3>
      </div>
    )
  }

  return (
    <div>
      <button
        onClick={() => setPlaying(true)}
        style={{
          position: 'relative',
          display: 'block',
          width: '100%',
          paddingBottom: '56.25%',
          height: 0,
          overflow: 'hidden',
          borderRadius: '8px',
          border: 'none',
          cursor: 'pointer',
          background: '#000',
        }}
      >
        <img
          src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
          alt={video.title}
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'rgba(0, 0, 0, 0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      </button>
      <h3 style={{
        fontSize: '14px',
        fontFamily: 'var(--font-body)',
        color: 'var(--color-text)',
        marginTop: '12px',
        lineHeight: 1.4,
      }}>
        {video.title}
      </h3>
    </div>
  )
}

export default function VideoPage() {
  return (
    <div className="page-enter" style={{ padding: '60px 0' }}>
      <div className="container">
        <div className="video-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '40px 24px',
        }}>
          {videos.map((video) => (
            <VideoCard key={'src' in video ? video.src : video.id} video={video} />
          ))}
        </div>
      </div>
    </div>
  )
}
