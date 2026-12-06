import type { CSSProperties } from "react";
import type { SignGeometry } from "./constants";

interface SignPlateProps {
  /** Id of the cut-out mask; the one-colour mark punches the letters and rim out of the plate. */
  cutId: string;
  glyphs: string;
  /** False on the app icon, whose tile is the plate. */
  hasPlate?: boolean;
  /** False where the rim would be under a pixel wide (round 2: the 16 px small mark). */
  hasRim?: boolean;
  sign: SignGeometry;
}

/** A sign plate (--mark-plate) with its rim and letters (--mark-ink). */
export const SignPlate = ({ cutId, glyphs, hasPlate = true, hasRim = true, sign }: SignPlateProps) => {
  const { plate, rim, rimWidth } = sign;
  const rimShape = (
    <rect
      fill="none"
      height={rim.height}
      rx={rim.radius}
      strokeWidth={rimWidth}
      width={rim.width}
      x={rim.x}
      y={rim.y}
    />
  );
  const cutStyle: CSSProperties & Record<"--sign-cut", string> = {
    "--sign-cut": `url(#${cutId})`,
  };
  return (
    <g className="sign-plate" style={cutStyle}>
      {hasPlate && (
        <>
          {/* The default mask region starts at the origin and the plate's box is negative, so set it to the plate. */}
          <mask height={plate.height} id={cutId} maskUnits="userSpaceOnUse" width={plate.width} x={plate.x} y={plate.y}>
            <rect fill="#fff" height={plate.height} rx={plate.radius} width={plate.width} x={plate.x} y={plate.y} />
            {hasRim && <g stroke="#000">{rimShape}</g>}
            <path d={glyphs} fill="#000" />
          </mask>
          <rect
            className="sign-plate__plate"
            fill="var(--mark-plate)"
            height={plate.height}
            rx={plate.radius}
            width={plate.width}
            x={plate.x}
            y={plate.y}
          />
        </>
      )}
      {hasRim && <g stroke="var(--mark-ink)">{rimShape}</g>}
      <path d={glyphs} fill="var(--mark-ink)" />
    </g>
  );
};
