import { Document, Page, Text, View, Link } from "@react-pdf/renderer";
import styles from "./RoadmapPDF.styles";

function getPhaseProgress(phase, progress) {
  const actions = phase.actions || [];

  if (!actions.length) return 0;

  const completed = actions.filter((action) =>
    progress?.completedTasks?.includes(action.id),
  ).length;

  return Math.round((completed / actions.length) * 100);
}

function getValidUrl(url) {
  try {
    const parsed = new URL(url);

    if (!["http:", "https:"].includes(parsed.protocol)) {
      return null;
    }

    return parsed.href;
  } catch {
    return null;
  }
}

export default function RoadmapPDF({ roadmap, progress, overallProgress }) {
  if (!roadmap) return null;

  const phases = roadmap.phases || [];

  const totalTasks = phases.reduce(
    (total, phase) => total + (phase.actions?.length || 0),
    0,
  );

  const completedTasks = phases.reduce(
    (total, phase) =>
      total +
      (phase.actions || []).filter((action) =>
        progress?.completedTasks?.includes(action.id),
      ).length,
    0,
  );

  return (
    <Document
      title={roadmap.title || "My Personal Roadmap"}
      author="RoadmapAI"
      subject="Personalized Roadmap"
    >
      <Page size="A4" style={styles.page} wrap>
        {/* Header */}
        <View style={styles.header} fixed>
          <Text style={styles.brand}>RoadmapAI</Text>
          <Text style={styles.headerText}>YOUR PERSONALIZED JOURNEY</Text>
        </View>

        {/* Roadmap Overview */}
        <View>
          <Text style={styles.title}>
            {roadmap.title || "My Personal Roadmap"}
          </Text>

          {roadmap.description && (
            <Text style={styles.description}>{roadmap.description}</Text>
          )}

          <View style={styles.overview}>
            <Text style={styles.sectionTitle}>Roadmap Overview</Text>

            <Text style={styles.overviewLabel}>TOTAL PHASES</Text>
            <Text style={styles.overviewValue}>{phases.length} phases</Text>

            <Text style={styles.overviewLabel}>TASKS COMPLETED</Text>
            <Text style={styles.overviewValue}>
              {completedTasks} of {totalTasks}
            </Text>

            <Text style={styles.overviewLabel}>OVERALL PROGRESS</Text>
            <Text style={styles.overviewValue}>{overallProgress ?? 0}%</Text>

            <View style={styles.progressTrack}>
              <View
                style={{
                  ...styles.progressFill,
                  width: `${Math.min(100, Math.max(0, overallProgress ?? 0))}%`,
                }}
              />
            </View>
          </View>
        </View>

        {/* Roadmap Phases */}
        <Text style={styles.sectionTitle}>Your Journey</Text>

        {phases.map((phase, index) => {
          const phaseProgress = getPhaseProgress(phase, progress);

          return (
            <View key={phase.id ?? index} style={styles.phase} wrap>
              {/* Phase Header */}
              <View style={styles.phaseHeader} wrap={false}>
                <Text style={styles.phaseLabel}>
                  PHASE {String(phase.id ?? index + 1).padStart(2, "0")}
                </Text>

                <Text style={styles.phaseTitle}>{phase.title}</Text>

                {phase.durationWeeks != null && (
                  <Text style={styles.phaseDescription}>
                    Duration: {phase.durationWeeks}{" "}
                    {phase.durationWeeks === 1 ? "week" : "weeks"}
                  </Text>
                )}

                {phase.description && (
                  <Text style={styles.phaseDescription}>
                    {phase.description}
                  </Text>
                )}
              </View>

              {/* Focus Areas */}
              {phase.focusAreas?.length > 0 && (
                <View>
                  <Text style={styles.subsection}>Key Focus Areas</Text>

                  {phase.focusAreas.map((item, i) => (
                    <View key={i} style={styles.bullet} wrap={false}>
                      <Text style={styles.bulletDot}>•</Text>
                      <Text style={styles.bulletText}>{item}</Text>
                    </View>
                  ))}
                </View>
              )}

              {/* Action Steps */}
              {phase.actions?.length > 0 && (
                <View>
                  <Text style={styles.subsection}>Action Steps</Text>

                  {phase.actions.map((action, i) => {
                    const completed = progress?.completedTasks?.includes(
                      action.id,
                    );

                    return (
                      <View
                        key={action.id ?? i}
                        style={styles.task}
                        wrap={false}
                      >
                        <View
                          style={[
                            styles.checkbox,
                            completed && styles.completedCheckbox,
                          ]}
                        />

                        <Text
                          style={[
                            styles.taskText,
                            completed && styles.completedText,
                          ]}
                        >
                          {action.title}
                        </Text>
                      </View>
                    );
                  })}
                </View>
              )}

              {/* Learning Resources */}
              {phase.learningResources?.length > 0 && (
                <View>
                  <Text style={styles.subsection}>Learning Resources</Text>

                  {phase.learningResources.map((resource, i) => {
                    const url = getValidUrl(resource.url);

                    return (
                      <View key={i} style={styles.resource} wrap={false}>
                        {resource.type && (
                          <Text style={styles.resourceType}>
                            {resource.type}
                          </Text>
                        )}

                        {url ? (
                          <Link src={url} style={styles.resourceTitle}>
                            {resource.title}
                          </Link>
                        ) : (
                          <Text style={styles.resourceTitle}>
                            {resource.title}
                          </Text>
                        )}

                        {url && (
                          <Link src={url} style={styles.resourceLink}>
                            Explore Resource
                          </Link>
                        )}
                      </View>
                    );
                  })}
                </View>
              )}

              {/* Success Indicators */}
              {phase.successIndicators?.length > 0 && (
                <View style={styles.successSection} wrap>
                  <Text style={styles.successHeading}>Success Indicators</Text>

                  {phase.successIndicators.map((indicator, i) => (
                    <View key={i} style={styles.successItem} wrap={false}>
                      <Text style={styles.successIcon}>{i + 1}.</Text>
                      <Text style={styles.successText}>{indicator}</Text>
                    </View>
                  ))}
                </View>
              )}

              {/* Phase Progress */}
              <Text style={styles.progressText}>
                Phase Progress: {phaseProgress}%
              </Text>

              <View style={styles.progressTrack}>
                <View
                  style={{
                    ...styles.progressFill,
                    width: `${phaseProgress}%`,
                  }}
                />
              </View>
            </View>
          );
        })}

        {/* Footer */}
        <View style={styles.footer} fixed>
          <Text>ROADMAPAI · YOUR JOURNEY, YOUR PACE</Text>
          <Text
            render={({ pageNumber, totalPages }) =>
              `Page ${pageNumber} of ${totalPages}`
            }
          />
        </View>
      </Page>
    </Document>
  );
}
