import { useContent } from "@/content/ContentContext";
import { Card, PanelHeader, Toggle } from "./_ui";

export const EffectsPanel = () => {
  const { content, update } = useContent();
  const e = content.effects;
  const set = (patch: Partial<typeof e>) => update("effects", { ...e, ...patch });
  return (
    <>
      <PanelHeader title="Animations & effects" description="Toggle global plumbing-themed animations." />
      <Card>
        <Toggle label="Water Flow page transition" checked={e.waterFlowTransition} onChange={(v) => set({ waterFlowTransition: v })} />
        <Toggle label="Bubble Trail cursor" checked={e.bubbleCursor} onChange={(v) => set({ bubbleCursor: v })} />
      </Card>
      <p className="text-sm text-muted-foreground">
        Other animations (Pipe Loader, Droplet Hover, Leaky Pipe Fix, Drain Spiral, Pressure Gauge, Faucet Reveal, Pipe Maze, Splash Testimonials, Hydro Shine) are placed contextually across the site and run automatically.
      </p>
    </>
  );
};
