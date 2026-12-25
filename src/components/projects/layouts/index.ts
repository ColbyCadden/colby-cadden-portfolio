import type { ComponentType } from "react";
import type { LayoutProps } from "@/components/projects/layouts/types";
import { PinnedLayout } from "@/components/projects/layouts/PinnedLayout";
import { SlidesLayout } from "@/components/projects/layouts/SlidesLayout";
import { StoryLayout } from "@/components/projects/layouts/StoryLayout";
import { TabsLayout } from "@/components/projects/layouts/TabsLayout";
import { TilesLayout } from "@/components/projects/layouts/TilesLayout";

export const projectLayouts: { name: string; Layout: ComponentType<LayoutProps> }[] = [
  { name: "Story", Layout: StoryLayout },
  { name: "Slides", Layout: SlidesLayout },
  { name: "Scroll", Layout: PinnedLayout },
  { name: "Tabs", Layout: TabsLayout },
  { name: "Tiles", Layout: TilesLayout },
];
