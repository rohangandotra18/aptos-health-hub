type Props = { size?: number };

export function Orb({ size = 320 }: Props) {
  return (
    <div className="orb-wrap" style={{ width: size, height: size }}>
      <div className="orb-glow" />
      <div className="orb-halo h1" />
      <div className="orb-halo h2" />
      <div className="orb" style={{ width: size, height: size }}>
        <div className="orb-swirl">
          <div
            className="blob-c"
            style={{
              left: "12%", top: "46%", width: "62%", height: "62%",
              background: "radial-gradient(circle, rgba(230,180,94,0.85), rgba(230,180,94,0) 68%)",
            }}
          />
          <div
            className="blob-c"
            style={{
              right: "8%", top: "18%", width: "46%", height: "46%",
              background: "radial-gradient(circle, rgba(212,131,106,0.7), rgba(212,131,106,0) 70%)",
            }}
          />
        </div>
        <div className="orb-swirl-r">
          <div
            className="blob-c"
            style={{
              left: "40%", top: "8%", width: "54%", height: "54%",
              background: "radial-gradient(circle, rgba(123,166,138,0.9), rgba(123,166,138,0) 66%)",
            }}
          />
          <div
            className="blob-c"
            style={{
              left: "4%", top: "10%", width: "40%", height: "40%",
              background: "radial-gradient(circle, rgba(90,158,166,0.85), rgba(90,158,166,0) 68%)",
            }}
          />
        </div>
        <div className="orb-swirl" style={{ animationDuration: "11s", opacity: 0.85 }}>
          <div
            className="blob-c"
            style={{
              left: "30%", top: "50%", width: "50%", height: "50%",
              background: "radial-gradient(circle, rgba(126,210,180,0.8), rgba(126,210,180,0) 66%)",
            }}
          />
        </div>
        <div className="orb-highlight" />
        <div className="orb-spec" />
        <div className="orb-rim" />
      </div>
    </div>
  );
}
