import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  Sequence,
  OffthreadVideo,
} from "remotion";

type NodeKind = "image" | "prompt" | "process" | "output";

type NodeData = {
  id: number;
  title: string;
  subtitle: string;
  kind: NodeKind;
  image?: string;
  text?: string;
  x: number;
  y: number;
  w: number;
  h: number;
  reveal: number;
  accent: string;
};

const nodes: NodeData[] = [
  {
    id: 1,
    title: "Load Product Image",
    subtitle: "Input reference",
    kind: "image",
    image: staticFile("/product.png"),
    x: 80,
    y: 310,
    w: 300,
    h: 390,
    reveal: 10,
    accent: "#f59e0b",
  },
  {
    id: 2,
    title: "Creative Brief",
    subtitle: "Brand direction",
    kind: "prompt",
    text:
      "Premium skincare UGC ad\nClean pink aesthetic\nSoft beauty lighting\nMinimal luxury composition\nReadable bottle label",
    x: 500,
    y: 250,
    w: 360,
    h: 260,
    reveal: 35,
    accent: "#38bdf8",
  },
  {
    id: 3,
    title: "Shot Prompt Builder",
    subtitle: "Prompt system",
    kind: "prompt",
    text:
      "Generate 3 scenes:\n01 Hero product shot\n02 Macro serum texture\n03 UGC hand-held routine\n\nNegative: watermark, distortion, random text",
    x: 500,
    y: 610,
    w: 360,
    h: 300,
    reveal: 55,
    accent: "#a78bfa",
  },
  {
    id: 4,
    title: "Hero Scene",
    subtitle: "Generated image",
    kind: "image",
    image: staticFile("/hero.png"),
    x: 1020,
    y: 150,
    w: 300,
    h: 350,
    reveal: 85,
    accent: "#f472b6",
  },
  {
    id: 5,
    title: "Texture Scene",
    subtitle: "Generated image",
    kind: "image",
    image: staticFile("/texture.png"),
    x: 1020,
    y: 570,
    w: 300,
    h: 350,
    reveal: 105,
    accent: "#fb7185",
  },
  {
    id: 6,
    title: "UGC Scene",
    subtitle: "Generated image",
    kind: "image",
    image: staticFile("/handheld.png"),
    x: 1020,
    y: 990,
    w: 300,
    h: 350,
    reveal: 125,
    accent: "#facc15",
  },
  {
    id: 7,
    title: "Motion Prompt",
    subtitle: "Image-to-video direction",
    kind: "prompt",
    text:
      "Slow camera push-in\nGlossy reflections move\nTiny droplets shimmer\nKeep product stable\nNo extra text or objects",
    x: 1490,
    y: 500,
    w: 380,
    h: 300,
    reveal: 160,
    accent: "#22c55e",
  },
  {
    id: 8,
    title: "Google Flow / Veo",
    subtitle: "Video generation",
    kind: "process",
    text:
      "3 credit-safe clips\nClip 1: UGC + Hero\nClip 2: Dropper + Texture\nClip 3: Routine + Final",
    x: 2030,
    y: 430,
    w: 360,
    h: 300,
    reveal: 190,
    accent: "#60a5fa",
  },
  {
    id: 9,
    title: "Motion Clip",
    subtitle: "Generated video frame",
    kind: "image",
    image: staticFile("/dropper.png"),
    x: 2550,
    y: 250,
    w: 300,
    h: 350,
    reveal: 220,
    accent: "#34d399",
  },
  {
    id: 10,
    title: "Final UGC Ad",
    subtitle: "Ready for reel",
    kind: "output",
    image: staticFile("/final.png"),
    x: 2550,
    y: 760,
    w: 300,
    h: 350,
    reveal: 245,
    accent: "#fbbf24",
  },
];

export const NodeWorkflowVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#050608" }}>
      {/* First 18 seconds: node workflow board */}
      <Sequence from={0} durationInFrames={1474}>
        <NodeBoardOnly />
      </Sequence>
      {/* After 18 seconds: full ad video */}
      <Sequence from={540} durationInFrames={900}>
        <FullAdVideo />
      </Sequence>
    </AbsoluteFill>
  );
};

const NodeBoardOnly: React.FC = () => {
  const frame = useCurrentFrame();

  const cameraX = interpolate(frame, [0, 540], [0, -1850], {
    extrapolateRight: "clamp",
  });

  const cameraScale = interpolate(frame, [0, 540], [1, 1.03], {
    extrapolateRight: "clamp",
  });

  const titleOpacity = interpolate(frame, [0, 28], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "#050608",
        overflow: "hidden",
        color: "white",
        fontFamily: "Inter, Arial, sans-serif",
      }}
    >
      <TechnicalGrid />
      <CanvasGlow />

      <div
        style={{
          position: "absolute",
          width: 3100,
          height: 1920,
          transform: `translateX(${cameraX}px) scale(${cameraScale})`,
          transformOrigin: "center center",
        }}
      >
        <Header opacity={titleOpacity} />
        <WireLayer />

        {nodes.map((node) => (
          <ComfyNode key={node.id} node={node} />
        ))}
      </div>

      <BottomStatus />
    </AbsoluteFill>
  );
};

const Header: React.FC<{ opacity: number }> = ({ opacity }) => {
  return (
    <div
      style={{
        position: "absolute",
        left: 80,
        top: 60,
        opacity,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "8px 14px",
          borderRadius: 999,
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(251,191,36,0.32)",
          color: "#f6d98b",
          fontSize: 18,
          fontWeight: 800,
          letterSpacing: 0.4,
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#fbbf24",
            boxShadow: "0 0 12px #fbbf24",
          }}
        />
        AI WORKFLOW FOR SKINCARE BRANDS
      </div>

      <div
        style={{
          marginTop: 18,
          fontSize: 58,
          fontWeight: 950,
          lineHeight: 1,
          letterSpacing: -2.3,
          color: "#fff8e7",
        }}
      >
        Skincare UGC workflow
      </div>

      <div
        style={{
          marginTop: 12,
          fontSize: 24,
          color: "#b9c0cc",
          fontWeight: 600,
        }}
      >
        product reference → prompt nodes → generated scenes → motion video → final ad
      </div>
    </div>
  );
};

const ComfyNode: React.FC<{ node: NodeData }> = ({ node }) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [node.reveal, node.reveal + 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const yMove = interpolate(frame, [node.reveal, node.reveal + 24], [36, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const glow = interpolate(frame, [node.reveal, node.reveal + 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const hasImage = node.kind === "image" || node.kind === "output";

  return (
    <div
      style={{
        position: "absolute",
        left: node.x,
        top: node.y + yMove,
        width: node.w,
        height: node.h,
        opacity,
        borderRadius: 18,
        background: "rgba(17, 20, 29, 0.96)",
        border: `1px solid ${node.accent}66`,
        boxShadow: `0 0 ${24 * glow}px ${node.accent}33, 0 18px 60px rgba(0,0,0,0.65)`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          height: 54,
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          display: "flex",
          alignItems: "center",
          padding: "0 16px",
          gap: 10,
        }}
      >
        <div
          style={{
            width: 13,
            height: 13,
            borderRadius: "50%",
            background: node.accent,
            boxShadow: `0 0 14px ${node.accent}`,
          }}
        />

        <div>
          <div
            style={{
              fontSize: 17,
              fontWeight: 900,
              color: "#fff",
              lineHeight: 1,
            }}
          >
            {node.title}
          </div>

          <div
            style={{
              marginTop: 4,
              fontSize: 12,
              color: "#9aa4b3",
              fontWeight: 700,
              letterSpacing: 0.5,
              textTransform: "uppercase",
            }}
          >
            {node.subtitle}
          </div>
        </div>
      </div>
      <Port side="left" color={node.accent} top={92} label="input" />
      <Port side="right" color={node.accent} top={92} label="output" />
      {hasImage ? (
        <div
          style={{
            position: "absolute",
            left: 14,
            right: 14,
            top: 72,
            bottom: 16,
            borderRadius: 14,
            overflow: "hidden",
            background: "#050608",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <Img
            src={node.image!}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
            durationInFrames={1454} />
        </div>
      ) : (
        <div
          style={{
            position: "absolute",
            left: 18,
            right: 18,
            top: 78,
            bottom: 18,
            borderRadius: 14,
            background: "rgba(0,0,0,0.22)",
            border: "1px solid rgba(255,255,255,0.07)",
            padding: "18px 18px",
            whiteSpace: "pre-line",
            color: "#e7edf6",
            fontSize: 20,
            lineHeight: 1.42,
            fontWeight: 550,
          }}
        >
          {node.text}
        </div>
      )}
    </div>
  );
};

const Port: React.FC<{
  side: "left" | "right";
  color: string;
  top: number;
  label: string;
}> = ({ side, color, top, label }) => {
  return (
    <>
      <div
        style={{
          position: "absolute",
          top,
          [side]: -7,
          width: 14,
          height: 14,
          borderRadius: "50%",
          background: color,
          boxShadow: `0 0 12px ${color}`,
          zIndex: 5,
        }}
      />

      <div
        style={{
          position: "absolute",
          top: top - 4,
          [side]: side === "left" ? 14 : 18,
          color: "#7f8a99",
          fontSize: 10,
          fontWeight: 800,
          textTransform: "uppercase",
          letterSpacing: 0.7,
        }}
      >
        {label}
      </div>
    </>
  );
};

const WireLayer: React.FC = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [60, 140], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dashOffset = interpolate(frame, [0, 540], [150, 0], {
    extrapolateRight: "clamp",
  });

  const wires = [
    {
      d: "M380 402 C430 402 450 380 500 380",
      color: "rgba(251,191,36,0.75)",
    },
    {
      d: "M380 402 C430 520 450 725 500 760",
      color: "rgba(251,191,36,0.55)",
    },
    {
      d: "M860 380 C930 350 950 300 1020 300",
      color: "rgba(244,114,182,0.82)",
    },
    {
      d: "M860 760 C930 730 950 720 1020 720",
      color: "rgba(251,113,133,0.82)",
    },
    {
      d: "M860 760 C940 900 955 1120 1020 1140",
      color: "rgba(250,204,21,0.75)",
    },
    {
      d: "M1320 300 C1400 340 1420 540 1490 650",
      color: "rgba(255,255,255,0.32)",
    },
    {
      d: "M1320 720 C1400 720 1420 660 1490 650",
      color: "rgba(255,255,255,0.32)",
    },
    {
      d: "M1320 1140 C1400 1000 1420 760 1490 650",
      color: "rgba(255,255,255,0.32)",
    },
    {
      d: "M1870 650 C1950 650 1970 580 2030 580",
      color: "rgba(34,197,94,0.78)",
    },
    {
      d: "M2390 580 C2460 540 2480 400 2550 400",
      color: "rgba(96,165,250,0.78)",
    },
    {
      d: "M2390 580 C2470 660 2480 910 2550 910",
      color: "rgba(251,191,36,0.8)",
    },
  ];

  return (
    <svg
      width="3100"
      height="1920"
      style={{
        position: "absolute",
        inset: 0,
        opacity,
      }}
    >
      <defs>
        <marker
          id="arrowTech"
          markerWidth="12"
          markerHeight="12"
          refX="9"
          refY="4"
          orient="auto"
        >
          <path d="M0,0 L0,8 L11,4 z" fill="rgba(255,255,255,0.72)" />
        </marker>
      </defs>

      {wires.map((wire, index) => (
        <path
          key={index}
          d={wire.d}
          stroke={wire.color}
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="18 14"
          strokeDashoffset={dashOffset}
          markerEnd="url(#arrowTech)"
          style={{
            filter: "drop-shadow(0 0 8px rgba(255,255,255,0.16))",
          }}
        />
      ))}
    </svg>
  );
};

const TechnicalGrid: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px), radial-gradient(circle, rgba(251,191,36,0.18) 1px, transparent 1px)",
        backgroundSize: "80px 80px, 80px 80px, 24px 24px",
      }}
    />
  );
};

const CanvasGlow: React.FC = () => {
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: -180,
          top: 160,
          width: 540,
          height: 540,
          borderRadius: "50%",
          background: "rgba(251,191,36,0.08)",
          filter: "blur(90px)",
        }}
      />

      <div
        style={{
          position: "absolute",
          right: -160,
          bottom: 160,
          width: 620,
          height: 620,
          borderRadius: "50%",
          background: "rgba(255,120,180,0.08)",
          filter: "blur(100px)",
        }}
      />
    </AbsoluteFill>
  );
};

const BottomStatus: React.FC = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [390, 430], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 62,
        right: 62,
        bottom: 58,
        opacity,
        height: 58,
        borderRadius: 16,
        background: "rgba(8,10,14,0.82)",
        border: "1px solid rgba(251,191,36,0.22)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
        color: "#d7dde8",
        fontSize: 20,
        fontWeight: 750,
        boxShadow: "0 20px 60px rgba(0,0,0,0.45)",
      }}
    >
      <span>INPUT: product.png</span>
      <span>PROCESS: prompt → image generation → motion generation</span>
      <span>OUTPUT: final UGC ad</span>
    </div>
  );
};

const FullAdVideo: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: "#000",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <OffthreadVideo
        src={staticFile("/full-ad.mp4")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
    </AbsoluteFill>
  );
};