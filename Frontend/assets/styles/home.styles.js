import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#0D0D14",
  },
  scroll: {
    paddingBottom: 40,
  },

  // ── Permission ──
  permissionContainer: {
    flex: 1,
    backgroundColor: "#0D0D14",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 36,
  },
  permissionIcon: { fontSize: 52, marginBottom: 20 },
  permissionTitle: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 12,
    letterSpacing: 0.3,
  },
  permissionBody: {
    color: "#9090A8",
    fontSize: 15,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 32,
  },
  permissionBtn: {
    backgroundColor: "#7C6EF5",
    paddingHorizontal: 36,
    paddingVertical: 14,
    borderRadius: 100,
  },
  permissionBtnText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.4,
  },

  // ── Loading ──
  loadingContainer: {
    flex: 1,
    backgroundColor: "#0D0D14",
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  loadingText: {
    color: "#9090A8",
    fontSize: 14,
    marginTop: 8,
  },

  // ── Header ──
  header: {
    paddingTop: 64,
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  headerBell: {
    position: "absolute",
    top: 58,
    right: 24,
    zIndex: 1,
  },
  headerSub: {
    color: "#7C6EF5",
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 1.8,
    textTransform: "uppercase",
    marginBottom: 6,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "800",
    letterSpacing: -0.5,
    marginBottom: 14,
  },
  avgPill: {
    alignSelf: "flex-start",
    backgroundColor: "#1A1A28",
    borderRadius: 100,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: "#2A2A3D",
  },
  avgText: {
    color: "#9090A8",
    fontSize: 13,
    fontWeight: "500",
  },

  // ── Chart Card ──
  card: {
    marginHorizontal: 20,
    backgroundColor: "#13131F",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "#1F1F2E",
    marginBottom: 20,
  },
  chartRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    paddingTop: 24,
  },

  barCol: {
    alignItems: "center",
    flex: 1,
  },
  barValue: {
    color: "#9090A8",
    fontSize: 9,
    fontWeight: "700",
    marginBottom: 4,
    height: 14,
  },
  barValueSelected: {
    color: "#7C6EF5",
  },
  barTrack: {
    width: 26,
    height: 130,
    backgroundColor: "#1F1F30",
    borderRadius: 8,
    justifyContent: "flex-end",
    overflow: "hidden",
  },
  bar: {
    width: "100%",
    backgroundColor: "#2D2D48",
    borderRadius: 8,
  },
  barSelected: {
    backgroundColor: "#7C6EF5",
  },
  barToday: {
    backgroundColor: "#3D3D60",
  },
  barLabel: {
    color: "#5A5A78",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 8,
  },
  barLabelSelected: {
    color: "#7C6EF5",
  },
  todayDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#7C6EF5",
    marginTop: 4,
  },

  // ── Detail Section ──
  detailSection: {
    marginHorizontal: 20,
    marginBottom: 20,
    backgroundColor: "#13131F",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "#1F1F2E",
  },
  detailHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  detailDay: {
    color: "#9090A8",
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 0.5,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  detailTotal: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  badge: {
    backgroundColor: "#3A1A1A",
    borderRadius: 100,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  badgeText: {
    color: "#F5866E",
    fontSize: 12,
    fontWeight: "700",
  },
  badgeGood: {
    backgroundColor: "#1A3A2A",
  },
  badgeTextGood: {
    color: "#6EF5A8",
  },
  noDataText: {
    color: "#5A5A78",
    fontSize: 14,
    textAlign: "center",
    paddingVertical: 20,
  },
  appRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  appLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 12,
  },
  appRank: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  appIcon: {
    width: 30,
    height: 30,
    borderRadius: 8,
    marginRight: 12,
  },
  appRankText: {
    color: "#000000",
    fontSize: 13,
    fontWeight: "800",
  },
  appInfo: {
    flex: 1,
  },
  appName: {
    color: "#E0E0F0",
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 2,
  },
  appPkg: {
    color: "#5A5A78",
    fontSize: 10,
    marginBottom: 6,
  },
  progressTrack: {
    height: 3,
    backgroundColor: "#1F1F30",
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 2,
  },
  appTime: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
    minWidth: 44,
    textAlign: "right",
  },

  // ── Summary Cards ──
  summaryRow: {
    flexDirection: "row",
    marginHorizontal: 20,
    marginBottom: 20,
  },
  summaryCard: {
    backgroundColor: "#13131F",
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#1F1F2E",
  },
  summaryLabel: {
    color: "#5A5A78",
    fontSize: 11,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 8,
  },
  summaryValue: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "800",
    letterSpacing: -0.3,
    marginBottom: 2,
  },
  summarySubValue: {
    color: "#7C6EF5",
    fontSize: 12,
    fontWeight: "600",
  },

  // ── Footer ──
  footer: {
    alignItems: "center",
    paddingTop: 8,
  },
  footerText: {
    color: "#2A2A3D",
    fontSize: 11,
    fontWeight: "500",
  },

  barFuture: {
    backgroundColor: "#1A1A28",
    opacity: 0.4,
  },
});

export const rankColor = (idx) => {
  const palette = [
    "#7C6EF5",
    "#F5866E",
    "#6EC9F5",
    "#F5D56E",
    "#6EF5A8",
    "#F56EC9",
  ];
  return palette[idx % palette.length];
};

export const loginStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0A0F",
  },
  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 28,
    paddingVertical: 24,
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
  },
  logoContainer: {
    width: 68,
    height: 68,
    borderRadius: 20,
    backgroundColor: "#12121A",
    borderWidth: 1,
    borderColor: "#00E5A0",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  logoIcon: {
    fontSize: 30,
  },
  appName: {
    fontSize: 28,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  tagline: {
    fontSize: 13,
    color: "#555568",
    letterSpacing: 0.4,
  },
  form: {
    backgroundColor: "#12121A",
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: "#1E1E2E",
  },
  formTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 24,
  },
  inputWrapper: {
    marginBottom: 18,
  },
  inputLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: "#00E5A0",
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#0A0A0F",
    borderWidth: 1,
    borderColor: "#1E1E2E",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: "#FFFFFF",
    fontSize: 15,
  },
  passwordContainer: {
    position: "relative",
  },
  passwordInput: {
    paddingRight: 50,
  },
  eyeButton: {
    position: "absolute",
    right: 14,
    top: 14,
  },
  eyeIcon: {
    fontSize: 18,
  },
  button: {
    backgroundColor: "#00E5A0",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: "#0A0A0F",
    fontSize: 14,
    fontWeight: "800",
    letterSpacing: 1.5,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
    gap: 10,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#1E1E2E",
  },
  dividerText: {
    color: "#3A3A4A",
    fontSize: 13,
  },
  secondaryButton: {
    alignItems: "center",
  },
  secondaryButtonText: {
    color: "#555568",
    fontSize: 14,
  },
  secondaryButtonAccent: {
    color: "#00E5A0",
    fontWeight: "700",
  },
});

export const registerStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0A0F",
  },
  scroll: {
    paddingHorizontal: 28,
    paddingTop: 20,
  },
  header: {
    alignItems: "center",
    marginBottom: 32,
  },
  backButton: {
    alignSelf: "flex-start",
    padding: 8,
    marginBottom: 16,
  },
  backIcon: {
    color: "#00E5A0",
    fontSize: 22,
    fontWeight: "600",
  },
  logoContainer: {
    width: 60,
    height: 60,
    borderRadius: 18,
    backgroundColor: "#12121A",
    borderWidth: 1,
    borderColor: "#00E5A0",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  logoIcon: {
    fontSize: 26,
  },
  appName: {
    fontSize: 24,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  tagline: {
    fontSize: 13,
    color: "#555568",
    letterSpacing: 0.3,
  },
  form: {
    backgroundColor: "#12121A",
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: "#1E1E2E",
  },
  formTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 24,
  },
  inputWrapper: {
    marginBottom: 18,
  },
  inputLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: "#00E5A0",
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#0A0A0F",
    borderWidth: 1,
    borderColor: "#1E1E2E",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: "#FFFFFF",
    fontSize: 15,
  },
  inputError: {
    borderColor: "#FF4D6D",
  },
  errorHint: {
    color: "#FF4D6D",
    fontSize: 11,
    marginTop: 5,
    marginLeft: 4,
  },
  passwordContainer: {
    position: "relative",
  },
  passwordInput: {
    paddingRight: 50,
  },
  eyeButton: {
    position: "absolute",
    right: 14,
    top: 14,
  },
  eyeIcon: {
    fontSize: 18,
  },
  button: {
    backgroundColor: "#00E5A0",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: "#0A0A0F",
    fontSize: 14,
    fontWeight: "800",
    letterSpacing: 1.5,
  },
  loginLink: {
    alignItems: "center",
    marginTop: 20,
  },
  loginLinkText: {
    color: "#555568",
    fontSize: 14,
  },
  loginLinkAccent: {
    color: "#00E5A0",
    fontWeight: "700",
  },
  bottomSpacer: {
    height: 40,
  },
});

export const groupsStyles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#0F0F14",
  },

  // Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 16,
    backgroundColor: "#0F0F14",
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: -0.5,
  },
  headerActions: {
    flexDirection: "row",
    gap: 8,
  },
  headerBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#1A1A24",
    borderWidth: 1,
    borderColor: "#2A2A38",
  },
  headerBtnPrimary: {
    backgroundColor: "#7C6EF5",
    borderColor: "#7C6EF5",
  },
  headerBtnText: {
    color: "#aaa",
    fontSize: 14,
    fontWeight: "600",
  },

  // Scroll
  scroll: {
    padding: 16,
    paddingBottom: 40,
  },
  scrollCenter: {
    flexGrow: 1,
    justifyContent: "center",
  },

  // Loading
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  // Empty state
  emptyContainer: {
    alignItems: "center",
    paddingVertical: 48,
    paddingHorizontal: 32,
  },
  emptyIcon: {
    fontSize: 52,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 28,
  },
  emptyActions: {
    flexDirection: "row",
    gap: 10,
  },
  emptyBtn: {
    backgroundColor: "#7C6EF5",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
  },
  emptyBtnOutline: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#7C6EF5",
  },
  emptyBtnText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },

  // Group card
  groupCard: {
    backgroundColor: "#1A1A24",
    borderRadius: 16,
    marginBottom: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#252532",
  },
  groupCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
  },
  groupIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "#7C6EF520",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  groupIconText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#7C6EF5",
  },
  groupHeaderInfo: {
    flex: 1,
  },
  groupName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 2,
  },
  groupMeta: {
    fontSize: 13,
    color: "#666",
  },
  chevron: {
    fontSize: 22,
    color: "#555",
    transform: [{ rotate: "0deg" }],
  },
  chevronOpen: {
    transform: [{ rotate: "90deg" }],
  },

  // Invite code
  inviteRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#13131C",
    marginHorizontal: 12,
    marginBottom: 4,
    borderRadius: 10,
    paddingRight: 6,
  },
  inviteCopyArea: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: 16,
    paddingRight: 8,
    paddingVertical: 10,
  },
  inviteCopied: {
    color: "#4ADE80",
    fontWeight: "700",
  },
  inviteShareBtn: {
    backgroundColor: "#7C6EF5",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  inviteShareText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  inviteLabel: {
    fontSize: 12,
    color: "#555",
    marginRight: 8,
    fontWeight: "500",
  },
  inviteCode: {
    flex: 1,
    fontSize: 13,
    color: "#7C6EF5",
    fontWeight: "600",
    letterSpacing: 1,
    fontFamily: "monospace",
  },
  inviteCopy: {
    fontSize: 11,
    color: "#444",
  },

  // Members
  membersDivider: {
    height: 1,
    backgroundColor: "#252532",
    marginHorizontal: 16,
    marginBottom: 8,
  },
  membersList: {
    paddingBottom: 4,
  },
  memberRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  memberAvatar: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#252532",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  memberAvatarText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#aaa",
  },
  memberInfo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  memberName: {
    fontSize: 14,
    color: "#ddd",
    fontWeight: "500",
  },
  ownerBadge: {
    backgroundColor: "#7C6EF520",
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  meBadge: {
    backgroundColor: "#00E5A020",
  },
  ownerBadgeText: {
    fontSize: 10,
    color: "#7C6EF5",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  lbHeader: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 6,
  },
  lbTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  lbSubtitle: {
    fontSize: 11,
    color: "#55556A",
  },
  lbRow: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 8,
    paddingHorizontal: 8,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 10,
  },
  lbRowMe: {
    backgroundColor: "#7C6EF512",
  },
  lbRank: {
    width: 30,
    alignItems: "center",
  },
  lbAvatar: {
    alignItems: "center",
    justifyContent: "center",
  },
  // Members who haven't synced today: faded, their stage isn't known yet
  lbAvatarIdle: {
    opacity: 0.35,
  },
  lbMedal: {
    fontSize: 20,
  },
  lbRankText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#55556A",
  },
  lbInfo: {
    flex: 1,
  },
  lbNameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  lbTrack: {
    height: 5,
    borderRadius: 3,
    backgroundColor: "#252532",
    marginTop: 7,
    overflow: "hidden",
  },
  lbFill: {
    height: "100%",
    borderRadius: 3,
    backgroundColor: "#7C6EF5",
  },
  lbFillFirst: {
    backgroundColor: "#4ADE80",
  },
  lbAgo: {
    fontSize: 11,
    color: "#55556A",
    marginTop: 5,
  },
  lbRight: {
    alignItems: "flex-end",
    gap: 6,
  },
  lbTime: {
    fontSize: 15,
    fontWeight: "700",
    color: "#fff",
  },
  lbKickBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: "#E0555520",
    borderWidth: 1,
    borderColor: "#E0555540",
  },
  meBadgeText: {
    color: "#00E5A0",
  },
  kickBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: "#E0555520",
    borderWidth: 1,
    borderColor: "#E0555540",
  },
  kickBtnText: {
    fontSize: 12,
    color: "#E05555",
    fontWeight: "600",
  },

  // Leave button
  sendBtn: {
    marginHorizontal: 12,
    marginTop: 8,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: "#7C6EF5",
    alignItems: "center",
  },
  sendBtnText: {
    fontSize: 14,
    color: "#fff",
    fontWeight: "600",
  },
  presetList: {
    maxHeight: 360,
  },
  presetItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#0F0F14",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#2A2A38",
    borderLeftWidth: 3,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 8,
  },
  presetText: {
    flex: 1,
    color: "#fff",
    fontSize: 15,
    lineHeight: 20,
  },
  presetRarity: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.8,
  },
  cardActions: {
    flexDirection: "row",
    gap: 8,
    margin: 12,
    marginTop: 8,
  },
  cardActionBtn: {
    flex: 1,
    margin: 0,
    marginTop: 0,
  },
  goalBtn: {
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: "#7C6EF515",
    borderWidth: 1,
    borderColor: "#7C6EF540",
    alignItems: "center",
  },
  goalBtnText: {
    fontSize: 14,
    color: "#7C6EF5",
    fontWeight: "600",
  },
  modalHint: {
    fontSize: 13,
    color: "#9090A8",
    lineHeight: 18,
    marginBottom: 12,
  },
  leaveBtn: {
    margin: 12,
    marginTop: 8,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: "#E0555510",
    borderWidth: 1,
    borderColor: "#E0555530",
    alignItems: "center",
  },
  leaveBtnText: {
    fontSize: 14,
    color: "#E05555",
    fontWeight: "600",
  },

  // Modal
  modalKeyboard: {
    flex: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "#000000cc",
    justifyContent: "flex-end",
  },
  modalBox: {
    backgroundColor: "#1A1A24",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
    borderTopWidth: 1,
    borderColor: "#2A2A38",
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  modalTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
  },
  modalClose: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#252532",
    alignItems: "center",
    justifyContent: "center",
  },
  modalCloseText: {
    fontSize: 14,
    color: "#888",
  },
  modalInput: {
    backgroundColor: "#0F0F14",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: "#fff",
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#2A2A38",
    marginBottom: 14,
  },
  modalBtn: {
    backgroundColor: "#7C6EF5",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  modalBtnDanger: {
    backgroundColor: "#E05555",
  },
  modalBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});

// shop styles
// Ista paleta kao Home i Groups: pozadina #0F0F14, kartice #1A1A24,
// ivice #252532, akcenat #7C6EF5, sporedni tekst #9090A8
export const shopStyles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#0F0F14",
  },

  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: -0.5,
  },
  headerSub: {
    fontSize: 13,
    color: "#9090A8",
    marginTop: 2,
  },
  pointsChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#1A1A24",
    borderWidth: 1,
    borderColor: "#2A2A38",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  coinEmoji: {
    fontSize: 16,
  },
  pointsText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  // Filter tabs (segmentirana kontrola, sve u jednom redu)
  filterRow: {
    flexDirection: "row",
    marginHorizontal: 16,
    marginTop: 4,
    marginBottom: 4,
    padding: 4,
    gap: 4,
    backgroundColor: "#1A1A24",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#252532",
  },
  filterTab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderRadius: 10,
  },
  filterLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#9090A8",
  },
  filterCountText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#55556A",
    marginTop: 2,
  },

  // List
  list: {
    padding: 16,
    paddingBottom: 32,
  },

  // Card
  card: {
    backgroundColor: "#1A1A24",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#252532",
    overflow: "hidden",
    marginBottom: 12,
  },
  cardOwned: {
    opacity: 0.6,
  },
  rarityBar: {
    height: 3,
    width: "100%",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 4,
  },
  rarityBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  rarityIcon: {
    fontSize: 11,
  },
  rarityLabel: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
  },
  ownedBadge: {
    backgroundColor: "#4ADE8022",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  ownedText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#4ADE80",
    letterSpacing: 0.8,
  },

  // Message
  messageText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#FFFFFF",
    fontStyle: "italic",
    paddingHorizontal: 16,
    paddingVertical: 12,
    lineHeight: 22,
  },
  messageTextOwned: {
    color: "#9090A8",
  },

  // Footer
  cardFooter: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    paddingTop: 4,
  },
  buyButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    borderRadius: 12,
    paddingVertical: 11,
    backgroundColor: "#7C6EF5",
  },
  buyButtonOwned: {
    backgroundColor: "#22222E",
  },
  coinIcon: {
    fontSize: 15,
  },
  buyButtonText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  ownedFooterText: {
    fontSize: 13,
    color: "#9090A8",
    fontWeight: "500",
  },

  // States
  centered: {
    flex: 1,
    backgroundColor: "#0F0F14",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  loadingText: {
    color: "#9090A8",
    fontSize: 14,
    marginTop: 8,
  },
  errorIcon: {
    fontSize: 40,
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#F87171",
  },
  errorSub: {
    fontSize: 13,
    color: "#9090A8",
    textAlign: "center",
    paddingHorizontal: 32,
  },
  retryBtn: {
    marginTop: 12,
    paddingHorizontal: 24,
    paddingVertical: 10,
    backgroundColor: "#7C6EF5",
    borderRadius: 12,
  },
  retryText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },

  // Empty
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  emptySub: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
  },
});

export const notificationStyles = StyleSheet.create({
  bell: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#1A1A24",
    borderWidth: 1,
    borderColor: "#252532",
    alignItems: "center",
    justifyContent: "center",
  },
  bellIcon: {
    fontSize: 20,
  },
  bellBadge: {
    position: "absolute",
    top: -4,
    right: -4,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    paddingHorizontal: 5,
    backgroundColor: "#E05555",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#0D0D14",
  },
  bellBadgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
  },
  overlay: {
    flex: 1,
    backgroundColor: "#000000cc",
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: "#1A1A24",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
    borderTopWidth: 1,
    borderColor: "#2A2A38",
    maxHeight: "80%",
  },
  sheetHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  sheetTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
  },
  markAll: {
    fontSize: 13,
    fontWeight: "600",
    color: "#7C6EF5",
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#252532",
    alignItems: "center",
    justifyContent: "center",
  },
  closeText: {
    fontSize: 14,
    color: "#888",
  },
  spinner: {
    marginVertical: 24,
  },
  list: {
    flexGrow: 0,
  },
  empty: {
    alignItems: "center",
    paddingVertical: 24,
  },
  emptyIcon: {
    fontSize: 36,
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 14,
    color: "#9090A8",
    textAlign: "center",
    lineHeight: 20,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#0F0F14",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#2A2A38",
    padding: 14,
    marginBottom: 8,
  },
  itemBody: {
    flex: 1,
  },
  itemType: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.8,
    color: "#7C6EF5",
    textTransform: "uppercase",
    marginBottom: 4,
  },
  itemMessage: {
    fontSize: 15,
    color: "#fff",
    lineHeight: 20,
  },
  itemFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 6,
  },
  itemDate: {
    fontSize: 12,
    color: "#55556A",
  },
  itemPoints: {
    fontSize: 12,
    fontWeight: "700",
    color: "#4ADE80",
  },
  readBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#7C6EF51A",
    borderWidth: 1,
    borderColor: "#7C6EF540",
    alignItems: "center",
    justifyContent: "center",
  },
  readBtnText: {
    color: "#7C6EF5",
    fontSize: 16,
    fontWeight: "700",
  },
});

export const streakStyles = StyleSheet.create({
  card: {
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 18,
    borderRadius: 20,
    backgroundColor: "#13131F",
    borderWidth: 1,
    borderColor: "#1F1F2E",
  },
  cardFrozen: {
    backgroundColor: "#60A5FA12",
    borderColor: "#60A5FA40",
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  flameWrap: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: "#F59E0B1F",
    alignItems: "center",
    justifyContent: "center",
  },
  flameWrapFrozen: {
    backgroundColor: "#60A5FA26",
  },
  flame: {
    fontSize: 28,
  },
  main: {
    flex: 1,
  },
  label: {
    color: "#9090A8",
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  countRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 6,
    marginTop: 2,
  },
  count: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "800",
  },
  countUnit: {
    color: "#9090A8",
    fontSize: 15,
    fontWeight: "600",
  },
  infoBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#252532",
    alignItems: "center",
    justifyContent: "center",
  },
  infoText: {
    color: "#9090A8",
    fontSize: 14,
    fontWeight: "700",
  },
  recordBadge: {
    alignSelf: "flex-start",
    marginTop: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: "#F59E0B22",
  },
  recordText: {
    color: "#F59E0B",
    fontSize: 12,
    fontWeight: "700",
  },
  statsRow: {
    flexDirection: "row",
    marginTop: 16,
    gap: 8,
  },
  stat: {
    flex: 1,
    backgroundColor: "#13131C",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  statLabel: {
    color: "#55556A",
    fontSize: 11,
    fontWeight: "600",
    marginBottom: 3,
  },
  statValue: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  frozenBox: {
    marginTop: 16,
  },
  frozenText: {
    color: "#C7D2FE",
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 12,
  },
  repairBtn: {
    backgroundColor: "#60A5FA",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
  },
  resetBtn: {
    backgroundColor: "#E05555",
  },
  repairBtnText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
  errorText: {
    color: "#9090A8",
    fontSize: 13,
    marginTop: 4,
  },
  retryText: {
    color: "#7C6EF5",
    fontSize: 13,
    fontWeight: "600",
    marginTop: 8,
  },
});

export const profileStyles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#0F0F14",
  },
  scroll: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: "center",
    paddingTop: 64,
    paddingBottom: 28,
  },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: 28,
    backgroundColor: "#7C6EF526",
    borderWidth: 1,
    borderColor: "#7C6EF555",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  avatarText: {
    color: "#7C6EF5",
    fontSize: 36,
    fontWeight: "800",
  },
  name: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "800",
  },
  // Avatar/streak cards already sit inside the padded scroll view
  embeddedCard: {
    marginHorizontal: 0,
    marginBottom: 14,
  },
  userId: {
    color: "#55556A",
    fontSize: 13,
    marginTop: 4,
  },
  sectionTitle: {
    color: "#9090A8",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.2,
    textTransform: "uppercase",
    marginBottom: 10,
    marginTop: 8,
  },
  statsGrid: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 10,
  },
  statTile: {
    flex: 1,
    backgroundColor: "#1A1A24",
    borderWidth: 1,
    borderColor: "#252532",
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 10,
    alignItems: "center",
  },
  statValue: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
  },
  statLabel: {
    color: "#9090A8",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 4,
  },
  card: {
    backgroundColor: "#1A1A24",
    borderWidth: 1,
    borderColor: "#252532",
    borderRadius: 16,
    marginBottom: 14,
    overflow: "hidden",
  },
  logoutCard: {
    marginTop: 4,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 12,
  },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#252532",
    alignItems: "center",
    justifyContent: "center",
  },
  rowIconDanger: {
    backgroundColor: "#E0555520",
  },
  rowIconText: {
    fontSize: 16,
    color: "#E05555",
  },
  rowBody: {
    flex: 1,
  },
  rowTitle: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },
  rowTitleDanger: {
    color: "#E05555",
  },
  rowSubtitle: {
    color: "#9090A8",
    fontSize: 12,
    marginTop: 2,
    lineHeight: 17,
  },
  divider: {
    height: 1,
    backgroundColor: "#252532",
    marginLeft: 62,
  },
  chevron: {
    color: "#55556A",
    fontSize: 22,
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusOn: {
    backgroundColor: "#4ADE8022",
  },
  statusOff: {
    backgroundColor: "#E0555522",
  },
  statusText: {
    fontSize: 11,
    fontWeight: "700",
  },
  statusTextOn: {
    color: "#4ADE80",
  },
  statusTextOff: {
    color: "#E05555",
  },
  version: {
    color: "#55556A",
    fontSize: 12,
    textAlign: "center",
    marginTop: 12,
  },
});

export const avatarStyles = StyleSheet.create({
  card: {
    marginHorizontal: 20,
    backgroundColor: "#13131F",
    borderWidth: 1,
    borderColor: "#1F1F2E",
    borderRadius: 20,
    padding: 18,
    marginBottom: 20,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  faceWrap: {
    width: 112,
    height: 112,
    borderRadius: 30,
    borderWidth: 1,
    backgroundColor: "#1A1A24",
    alignItems: "center",
    justifyContent: "center",
  },
  info: {
    flex: 1,
  },
  label: {
    color: "#9090A8",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  stageName: {
    fontSize: 22,
    fontWeight: "800",
    marginTop: 4,
  },
  stageText: {
    color: "#C0C0D0",
    fontSize: 13,
    lineHeight: 18,
    marginTop: 4,
  },
  track: {
    flexDirection: "row",
    gap: 6,
    marginTop: 18,
  },
  trackStep: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#252532",
  },
  trackLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 6,
  },
  trackLabel: {
    color: "#55556A",
    fontSize: 11,
    fontWeight: "600",
  },
  hint: {
    color: "#9090A8",
    fontSize: 12,
    lineHeight: 17,
    marginTop: 10,
  },
});
