import RoadmapContent from "@/components/roadmap/RoadmapContent";

export default async function RoadmapPage({ searchParams }) {
  const params = await searchParams;
  const roadmapId = params?.id || null;

  return <RoadmapContent roadmapId={roadmapId} />;
}
