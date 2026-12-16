import { StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  // Page
  page: {
    paddingTop: 55,
    paddingBottom: 55,
    paddingHorizontal: 45,
    fontFamily: "Helvetica",
    fontSize: 10,
    color: "#29263A",
    backgroundColor: "#FFFFFF",
  },

  // Header
  header: {
    position: "absolute",
    top: 22,
    left: 45,
    right: 45,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#EAE7F2",
  },

  brand: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#8B7CFF",
  },

  headerText: {
    fontSize: 8,
    color: "#88849A",
    letterSpacing: 0.5,
  },

  // Footer
  footer: {
    position: "absolute",
    bottom: 22,
    left: 45,
    right: 45,
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "#EAE7F2",
    paddingTop: 9,
    fontSize: 8,
    color: "#88849A",
  },

  // Roadmap Introduction
  title: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#29263A",
    marginBottom: 10,
    lineHeight: 1.3,
  },

  description: {
    fontSize: 10,
    lineHeight: 1.7,
    color: "#777386",
    marginBottom: 22,
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#29263A",
    marginBottom: 12,
  },

  // Overview
  overview: {
    backgroundColor: "#F7F5FF",
    padding: 17,
    borderRadius: 8,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: "#ECE8FF",
  },

  overviewLabel: {
    fontSize: 8,
    fontWeight: "bold",
    color: "#777386",
    marginBottom: 5,
    letterSpacing: 0.5,
  },

  overviewValue: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#29263A",
    marginBottom: 12,
  },

  progressTrack: {
    height: 6,
    backgroundColor: "#E8E4F4",
    borderRadius: 4,
    marginTop: 7,
  },

  progressFill: {
    height: 6,
    backgroundColor: "#8B7CFF",
    borderRadius: 4,
  },

  // Phase
  phase: {
    marginBottom: 22,
    paddingBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#EAE7F2",
  },

  phaseHeader: {
    backgroundColor: "#F7F5FF",
    padding: 12,
    borderRadius: 7,
    marginBottom: 12,
    borderLeftWidth: 3,
    borderLeftColor: "#8B7CFF",
  },

  phaseLabel: {
    fontSize: 8,
    fontWeight: "bold",
    color: "#8B7CFF",
    marginBottom: 6,
    letterSpacing: 0.7,
  },

  phaseTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#29263A",
    marginBottom: 5,
    lineHeight: 1.3,
  },

  phaseDescription: {
    fontSize: 9,
    lineHeight: 1.6,
    color: "#777386",
    marginBottom: 10,
  },

  // Subsections
  subsection: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#39354B",
    marginBottom: 9,
    marginTop: 12,
  },

  // Bullet Items
  bullet: {
    flexDirection: "row",
    marginBottom: 7,
    paddingLeft: 3,
  },

  bulletDot: {
    color: "#8B7CFF",
    marginRight: 7,
    fontSize: 10,
  },

  bulletText: {
    flex: 1,
    fontSize: 9,
    lineHeight: 1.5,
    color: "#625F70",
  },

  // Action Steps
  task: {
    flexDirection: "row",
    marginBottom: 8,
    alignItems: "flex-start",
  },

  checkbox: {
    width: 11,
    height: 11,
    borderWidth: 1,
    borderColor: "#AAA4BC",
    borderRadius: 3,
    marginRight: 8,
    marginTop: 1,
  },

  completedCheckbox: {
    backgroundColor: "#8B7CFF",
    borderColor: "#8B7CFF",
  },

  taskText: {
    flex: 1,
    fontSize: 9,
    lineHeight: 1.5,
    color: "#625F70",
  },

  completedText: {
    color: "#9691A2",
    textDecoration: "line-through",
  },

  // Learning Resources
  resource: {
    marginBottom: 10,
    marginLeft: 2,
    padding: 10,
    backgroundColor: "#FAF9FD",
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#EEEAF5",
  },

  resourceTitle: {
    fontSize: 9,
    fontWeight: "bold",
    color: "#39354B",
    marginBottom: 4,
  },

  resourceType: {
    fontSize: 8,
    color: "#8B7CFF",
    marginBottom: 4,
  },

  resourceLink: {
    fontSize: 8,
    color: "#7666E8",
    textDecoration: "underline",
  },

  // Success Indicators
  successSection: {
    backgroundColor: "#F7F5FF",
    borderWidth: 1,
    borderColor: "#EAE5FF",
    borderRadius: 7,
    padding: 12,
    marginTop: 12,
  },

  successHeading: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#51448F",
    marginBottom: 9,
  },

  successItem: {
    flexDirection: "row",
    marginBottom: 7,
    alignItems: "flex-start",
  },

  successIcon: {
    color: "#8B7CFF",
    fontSize: 9,
    marginRight: 7,
  },

  successText: {
    flex: 1,
    fontSize: 9,
    lineHeight: 1.5,
    color: "#514B68",
  },

  // Phase Progress
  progressText: {
    fontSize: 8,
    fontWeight: "bold",
    color: "#777386",
    marginTop: 12,
  },
});

export default styles;
