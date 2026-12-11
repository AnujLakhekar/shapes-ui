"use client";

import { PixaledBox } from "./pixaled-box";

export function Preview() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {/* 1. Notched Architectural Cutout */}
      <PixaledBox shape="notched" hues={[20, 35, 10, 45]} className="min-h-[150px]">
        <PixaledBox.Canvas />
        <PixaledBox.Glow />
        <PixaledBox.Content>
          <PixaledBox.Title>Notched Module</PixaledBox.Title>
          <PixaledBox.Description>
            Stepped top-right cutout with crisp SVG border tracking.
          </PixaledBox.Description>
        </PixaledBox.Content>
      </PixaledBox>

      {/* 2. Sloped Shard (Water hugs the angled floor!) */}
      <PixaledBox shape="shard" hues={[280, 200, 160]} className="min-h-[150px]">
        <PixaledBox.Canvas />
        <PixaledBox.Glow />
        <PixaledBox.Content>
          <PixaledBox.Title>Asymmetric Shard</PixaledBox.Title>
          <PixaledBox.Description>
            Pixelated water follows the tilted bottom contour.
          </PixaledBox.Description>
        </PixaledBox.Content>
      </PixaledBox>

      {/* 3. Ticket Shape with Dual Ceiling + Floor Waves */}
      <PixaledBox shape="ticket" className="min-h-[160px]">
        <PixaledBox.Canvas anchor="top" waveHeight={0.25} speed={0.7} />
        <PixaledBox.Canvas anchor="bottom" waveHeight={0.35} />
        <PixaledBox.Glow />
        <PixaledBox.Content className="py-2 text-center">
          <PixaledBox.Title>Ticket Punch</PixaledBox.Title>
          <PixaledBox.Description>Side notches + dual inverted waves.</PixaledBox.Description>
        </PixaledBox.Content>
      </PixaledBox>

      {/* 4. Organic Blob */}
      <PixaledBox shape="blob" hues={[330, 25, 55]} className="min-h-[150px]">
        <PixaledBox.Canvas />
        <PixaledBox.Glow />
        <PixaledBox.Content>
          <PixaledBox.Title>Organic Squircle</PixaledBox.Title>
          <PixaledBox.Description>Asymmetric border-radius fluid container.</PixaledBox.Description>
        </PixaledBox.Content>
      </PixaledBox>
    </div>
  );
}
