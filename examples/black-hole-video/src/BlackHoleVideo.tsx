import { Audio, AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import React from 'react';

const COLORS = {
  bg: '#02040a',
  white: '#f4f7ff',
  orange: '#ff8a32',
  gold: '#ffc46b',
};

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

const Stars: React.FC<{seed?: number}> = ({seed = 1}) => {
  const points = React.useMemo(() => Array.from({length: 180}, (_, i) => {
    const x = (i * 73 + seed * 29) % 100;
    const y = (i * 47 + seed * 17) % 100;
    const size = 1 + ((i * 11 + seed) % 3);
    const opacity = 0.25 + ((i * 13) % 60) / 100;
    return {x, y, size, opacity};
  }), [seed]);

  return (
    <AbsoluteFill>
      {points.map((p, i) => (
        <div key={i} style={{position: 'absolute', left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size, borderRadius: '50%', background: COLORS.white, opacity: p.opacity, boxShadow: `0 0 ${p.size * 4}px #fff`}} />
      ))}
    </AbsoluteFill>
  );
};

const BlackHole: React.FC<{zoom?: number; tilt?: number}> = ({zoom = 1, tilt = 0}) => {
  return (
    <div style={{position: 'absolute', left: '50%', top: '47%', width: 720 * zoom, height: 720 * zoom, transform: `translate(-50%, -50%) rotate(${tilt}deg)`}}>
      <div style={{position: 'absolute', inset: '19%', borderRadius: '50%', background: '#000', boxShadow: '0 0 45px 25px #000, 0 0 120px 45px rgba(255,110,30,.12)', zIndex: 4}} />
      <div style={{position: 'absolute', inset: '6%', borderRadius: '50%', border: '38px solid rgba(255,112,22,.82)', filter: 'blur(8px)', boxShadow: '0 0 40px #ff7b24, 0 0 150px rgba(255,174,55,.45)', transform: 'scaleY(.38)'}} />
      <div style={{position: 'absolute', inset: '11%', borderRadius: '50%', border: '18px solid rgba(255,215,145,.96)', filter: 'blur(4px)', boxShadow: '0 0 30px #ffd79a, 0 0 85px #ff8a32', transform: 'scaleY(.38)', zIndex: 3}} />
      <div style={{position: 'absolute', inset: '28%', borderRadius: '50%', border: '3px solid rgba(255,255,255,.9)', filter: 'blur(1px)', boxShadow: '0 0 25px #fff', zIndex: 5}} />
    </div>
  );
};

const Subtitles: React.FC<{text: string; eyebrow?: string}> = ({text, eyebrow}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const appear = spring({frame, fps, from: 0, to: 1, durationInFrames: 18, config: {damping: 18}});
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', padding: '0 70px 180px'}}>
      <div style={{width: '100%', opacity: appear, transform: `translateY(${interpolate(appear, [0, 1], [35, 0])}px)`, textAlign: 'center', color: COLORS.white, fontFamily: 'Arial, sans-serif', textShadow: '0 3px 24px #000'}}>
        {eyebrow && <div style={{fontSize: 28, letterSpacing: 5, textTransform: 'uppercase', marginBottom: 18, color: COLORS.gold, fontWeight: 700}}>{eyebrow}</div>}
        <div style={{fontSize: 52, lineHeight: 1.18, fontWeight: 600}}>{text}</div>
      </div>
    </AbsoluteFill>
  );
};

export const BlackHoleVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const scenes = [
    {start: 0, end: 240, eyebrow: 'Das Universum', text: 'Es gibt Orte, an denen selbst das Licht verschwindet.'},
    {start: 240, end: 420, eyebrow: 'Die Reise', text: 'Wir blicken in Tiefen, in denen die Zeit Milliarden von Jahren alt ist.'},
    {start: 420, end: 600, eyebrow: 'Die Geburt', text: 'Wenn ein sehr großer Stern stirbt, kann sein Kern kollabieren.'},
    {start: 600, end: 780, eyebrow: 'Der Ereignishorizont', text: 'Dort beginnt eine unsichtbare Grenze. Über sie gibt es keinen Weg zurück.'},
    {start: 780, end: 960, eyebrow: 'Raum und Zeit', text: 'Raum und Zeit werden verzerrt. Die Schwerkraft wird zur stärksten Kraft.'},
    {start: 960, end: 1140, eyebrow: 'Was wir sehen', text: 'Teleskope sehen keinen Körper, sondern Licht um einen schwarzen Schatten.'},
    {start: 1140, end: 1320, eyebrow: 'Die Entdeckung', text: 'So wurden M87 und Sagittarius A nach Jahren intensiver Forschung sichtbar.'},
    {start: 1320, end: 1500, eyebrow: 'Die Erkenntnis', text: 'Das Unsichtbare wird messbar — durch Licht, Schatten und Gravitation.'},
    {start: 1500, end: 1680, eyebrow: 'Der Blick zurück', text: 'Wir können sie nicht betreten. Doch ihre Geheimnisse lernen wir zu lesen.'},
    {start: 1680, end: 1800, eyebrow: 'Das Universum', text: 'Je weiter wir sehen, desto mehr Fragen werden sichtbar.'},
  ];

  const scene = scenes.find((s) => frame >= s.start && frame < s.end) ?? scenes[scenes.length - 1];
  const local = frame - scene.start;
  const progress = Math.min(local / (scene.end - scene.start), 1);
  const zoom = 0.75 + progress * 0.28;

  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 46%, #091126 0%, ${COLORS.bg} 58%, #000 100%)`, overflow: 'hidden'}}>
      <Stars seed={1 + Math.floor(frame / 300)} />

      {frame >= 420 && frame < 1140 && (
        <AbsoluteFill style={{opacity: interpolate(frame, [420, 500, 1100, 1140], [0, 1, 1, 0])}}>
          <div style={{position: 'absolute', left: '50%', top: '47%', width: 260, height: 260, transform: 'translate(-50%, -50%)', borderRadius: '50%', background: '#7ff3ff', boxShadow: '0 0 100px 40px #4cb9ff, 0 0 220px 90px rgba(255,190,80,.6)'}} />
        </AbsoluteFill>
      )}

      <div style={{position: 'absolute', inset: 0, opacity: interpolate(frame, [0, 300, 600, 1800], [.45, 1, 1, .75])}}>
        <BlackHole zoom={zoom} tilt={-6 + progress * 12} />
      </div>

      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 5, background: 'rgba(255,255,255,.12)'}}>
        <div style={{height: '100%', width: `${(frame / 1800) * 100}%`, background: COLORS.gold, boxShadow: `0 0 16px ${COLORS.gold}`}} />
      </div>

      <Subtitles text={scene.text} eyebrow={scene.eyebrow} />

      {frame < 180 && <div style={{position: 'absolute', left: 70, top: 75, color: '#fff', fontFamily: 'Arial', fontSize: 30, letterSpacing: 4, opacity: interpolate(frame, [0, 30, 150, 180], [0, 1, 1, 0])}}>SCHWARZE LÖCHER</div>}
    </AbsoluteFill>
  );
};
