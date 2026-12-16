import SharedRoadmapContent from "@/components/roadmap/SharedRoadmapContent";

export default async function SharedRoadmapPage({ params }) {
  const { shareId } = await params;

  return <SharedRoadmapContent shareId={shareId} />;
}