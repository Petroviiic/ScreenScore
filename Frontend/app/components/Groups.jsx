import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  StatusBar,
  StyleSheet,
  Alert,
  Modal,
  KeyboardAvoidingView,
  RefreshControl,
  Animated,
  Share,
} from "react-native";
import * as SecureStore from "expo-secure-store";
import * as Clipboard from "expo-clipboard";
import { groupsStyles as styles } from "@/assets/styles/home.styles";
import { useAppData } from "@/contexts/AppDataContext";
import { AvatarFace, getAvatarStage } from "@/app/components/Avatar";
const API_URL = "https://shenika-ovarian-unpiratically.ngrok-free.dev";

async function authFetch(path, options = {}) {
  const token = await SecureStore.getItemAsync("jwt_token");
  return fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...(options.headers || {}),
    },
  });
}

// ID ulogovanog korisnika citamo iz JWT tokena ("sub" claim), jer backend
// nema posebnu rutu koja vraca trenutnog korisnika.
async function getCurrentUserId() {
  try {
    const token = await SecureStore.getItemAsync("jwt_token");
    if (!token) return null;
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = payload + "=".repeat((4 - (payload.length % 4)) % 4);
    const sub = JSON.parse(atob(padded)).sub;
    return sub != null ? Number(sub) : null;
  } catch {
    return null;
  }
}

function todayDateString() {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${dd}`;
}

// All members of a group with their role: [{ user_id, username, role }]
async function fetchGroupMembers(groupId) {
  const res = await authFetch(
    `/v1/groups/get_group_members/${encodeURIComponent(groupId)}`,
    { method: "POST" },
  );
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error || `Status ${res.status}`);
  return Array.isArray(data.data) ? data.data : [];
}

// Today's screen time of members who already synced:
// [{ id, username, screen_time (minutes), recorded_at }]
async function fetchGroupStats(groupId) {
  const res = await authFetch(`/v1/stats/get-group-stats`, {
    method: "POST",
    body: JSON.stringify({
      group_id: groupId,
      desired_date: todayDateString(),
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error || `Status ${res.status}`);
  return Array.isArray(data.data) ? data.data : [];
}

// ─── Validacija (ista pravila kao na backendu: groups.go isValidString) ──────
const GROUP_NAME_MAX = 15;
const INVITE_CODE_MAX = 10;
const ALPHANUMERIC = /^[a-zA-Z0-9]+$/;

function validateGroupName(name) {
  if (name.length < 3 || name.length > GROUP_NAME_MAX)
    return `Group name must be 3–${GROUP_NAME_MAX} characters long.`;
  if (!ALPHANUMERIC.test(name))
    return "Group name can only contain letters (a–z) and numbers, without spaces.";
  return null;
}

// Group goal in hours. All limits are enforced by the backend; here we only
// turn the text into a number (accepting "1,5" as well as "1.5").
function parseGroupGoal(input) {
  return Number(input.replace(",", "."));
}

function validateInviteCode(code) {
  if (
    code.length < 3 ||
    code.length > INVITE_CODE_MAX ||
    !ALPHANUMERIC.test(code)
  )
    return "Invalid invite code. Check the code and try again.";
  return null;
}

// ─── Icons (simple SVG-style unicode replacements) ────────────────────────────
const Icon = ({ name, size = 16, color = "#fff" }) => {
  const icons = {
    plus: "+",
    users: "👥",
    crown: "👑",
    copy: "⧉",
    leave: "→",
    kick: "✕",
    close: "✕",
    refresh: "↻",
  };
  return (
    <Text style={{ fontSize: size, color, lineHeight: size + 4 }}>
      {icons[name] || "?"}
    </Text>
  );
};

// ─── Empty state ──────────────────────────────────────────────────────────────
function EmptyGroups({ onJoin, onCreate }) {
  return (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>🏠</Text>
      <Text style={styles.emptyTitle}>No groups yet</Text>
      <Text style={styles.emptySubtitle}>
        Create a group or join one with an invite code
      </Text>
      <View style={styles.emptyActions}>
        <TouchableOpacity style={styles.emptyBtn} onPress={onCreate}>
          <Text style={styles.emptyBtnText}>Create group</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.emptyBtn, styles.emptyBtnOutline]}
          onPress={onJoin}
        >
          <Text style={[styles.emptyBtnText, { color: "#7C6EF5" }]}>
            Join with code
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ─── Member row ───────────────────────────────────────────────────────────────
// screen_time from the backend is in minutes
function formatMinutes(min) {
  const total = Math.max(0, Math.round(min || 0));
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

// "updated 12 min ago" from the recorded_at of the last sync
function formatAgo(iso) {
  const t = new Date(iso).getTime();
  if (Number.isNaN(t)) return null;
  const min = Math.max(0, Math.floor((Date.now() - t) / 60000));
  if (min < 1) return "updated just now";
  if (min < 60) return `updated ${min} min ago`;
  const h = Math.floor(min / 60);
  if (h < 24) return `updated ${h}h ago`;
  return `updated ${Math.floor(h / 24)}d ago`;
}

const MEDALS = ["🥇", "🥈", "🥉"];

// Merge the member list (everyone + role) with today's stats (only members
// who synced). Synced members rank by least screen time, the rest go last.
function buildLeaderboard(members, stats) {
  const statsById = new Map((stats || []).map((s) => [s.id, s]));
  const rows = (members || []).map((m) => {
    const s = statsById.get(m.user_id);
    return {
      id: m.user_id,
      username: m.username,
      role: m.role,
      synced: !!s,
      screen_time: s ? s.screen_time || 0 : null,
      recorded_at: s?.recorded_at ?? null,
    };
  });
  return rows.sort((a, b) => {
    if (a.synced !== b.synced) return a.synced ? -1 : 1;
    return (a.screen_time || 0) - (b.screen_time || 0);
  });
}

// One leaderboard row. Least screen time ranks first.
function LeaderboardRow({
  member,
  rank,
  maxMinutes,
  currentUserId,
  isAdmin,
  onKick,
}) {
  const isMe = member.id === currentUserId;
  // Only the group admin can kick (backend: /groups/kick checks the role)
  const canKick = isAdmin && !isMe;
  const pct =
    member.synced && maxMinutes > 0
      ? (member.screen_time / maxMinutes) * 100
      : 0;
  const ago = member.synced
    ? formatAgo(member.recorded_at)
    : "no screen time synced today";

  return (
    <View style={[styles.lbRow, isMe && styles.lbRowMe]}>
      <View style={styles.lbRank}>
        {!member.synced ? (
          <Text style={styles.lbRankText}>–</Text>
        ) : rank <= 3 ? (
          <Text style={styles.lbMedal}>{MEDALS[rank - 1]}</Text>
        ) : (
          <Text style={styles.lbRankText}>#{rank}</Text>
        )}
      </View>
      {/* Avatar for the member's screen time today (screen_time is in minutes).
          Not animated, so long lists stay smooth on slower phones. */}
      <View style={[styles.lbAvatar, !member.synced && styles.lbAvatarIdle]}>
        <AvatarFace
          stage={getAvatarStage((member.screen_time || 0) * 60000).stage}
          size={34}
          animated={false}
        />
      </View>
      <View style={styles.lbInfo}>
        <View style={styles.lbNameRow}>
          <Text style={styles.memberName} numberOfLines={1}>
            {member.username || `User #${member.id}`}
          </Text>
          {isMe && (
            <View style={[styles.ownerBadge, styles.meBadge]}>
              <Text style={[styles.ownerBadgeText, styles.meBadgeText]}>
                you
              </Text>
            </View>
          )}
        </View>
        {member.synced && (
          <View style={styles.lbTrack}>
            <View
              style={[
                styles.lbFill,
                { width: `${Math.max(pct, 2)}%` },
                rank === 1 && styles.lbFillFirst,
              ]}
            />
          </View>
        )}
        {ago && <Text style={styles.lbAgo}>{ago}</Text>}
      </View>
      <View style={styles.lbRight}>
        <Text style={styles.lbTime}>
          {member.synced ? formatMinutes(member.screen_time) : "—"}
        </Text>
        {canKick && (
          <TouchableOpacity
            style={styles.lbKickBtn}
            onPress={() => onKick(member)}
          >
            <Text style={styles.kickBtnText}>Kick</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

// ─── Group card ───────────────────────────────────────────────────────────────
function GroupCard({
  group,
  currentUserId,
  onLeave,
  onKick,
  onSetGoal,
  onSendMessage,
}) {
  const [expanded, setExpanded] = useState(false);
  const [members, setMembers] = useState(null);
  const [stats, setStats] = useState(null);
  const [membersLoading, setMembersLoading] = useState(false);
  const [membersError, setMembersError] = useState(null);

  // Members (with roles) are loaded right away, because the admin-only
  // buttons on the card depend on them.
  const loadMembers = useCallback(async () => {
    try {
      setMembers(await fetchGroupMembers(group.id));
      setMembersError(null);
    } catch (err) {
      setMembersError(err.message);
    }
  }, [group.id]);

  // Today's screen time is only needed for the leaderboard (expanded card)
  const loadLeaderboard = useCallback(async () => {
    setMembersLoading(true);
    try {
      const [m, s] = await Promise.all([
        fetchGroupMembers(group.id),
        fetchGroupStats(group.id),
      ]);
      setMembers(m);
      setStats(s);
      setMembersError(null);
    } catch (err) {
      setMembersError(err.message);
    } finally {
      setMembersLoading(false);
    }
  }, [group.id]);

  useEffect(() => {
    loadMembers();
  }, [loadMembers]);

  useEffect(() => {
    if (expanded) loadLeaderboard();
  }, [expanded, loadLeaderboard]);

  const isAdmin =
    currentUserId != null &&
    !!members?.some((m) => m.user_id === currentUserId && m.role === "admin");

  const ranked = buildLeaderboard(members, stats);
  const syncedCount = ranked.filter((m) => m.synced).length;
  const maxMinutes = Math.max(
    0,
    ...ranked.filter((m) => m.synced).map((m) => m.screen_time),
  );

  const [copied, setCopied] = useState(false);
  const copiedTimer = useRef(null);
  useEffect(() => () => clearTimeout(copiedTimer.current), []);

  const copyInviteCode = async () => {
    try {
      await Clipboard.setStringAsync(group.invite_code);
      setCopied(true);
      clearTimeout(copiedTimer.current);
      copiedTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard not available: at least show the code
      Alert.alert("Invite code", group.invite_code);
    }
  };

  const shareInviteCode = () => {
    // Opens the system share sheet (WhatsApp, Viber, Messages...)
    Share.share({
      message:
        `Join my group "${group.name}" on ScreenScore and let's see who ` +
        `spends less time on their phone! Invite code: ${group.invite_code}`,
    }).catch(() => {});
  };

  return (
    <View style={styles.groupCard}>
      {/* Card header */}
      <TouchableOpacity
        style={styles.groupCardHeader}
        onPress={() => setExpanded((v) => !v)}
        activeOpacity={0.75}
      >
        <View style={styles.groupIconWrap}>
          <Text style={styles.groupIconText}>
            {(group.name || "G")[0].toUpperCase()}
          </Text>
        </View>
        <View style={styles.groupHeaderInfo}>
          <Text style={styles.groupName}>{group.name}</Text>
          <Text style={styles.groupMeta}>
            {members
              ? `${members.length} ${members.length === 1 ? "member" : "members"}`
              : "Tap to see members"}
          </Text>
        </View>
        <Text style={[styles.chevron, expanded && styles.chevronOpen]}>›</Text>
      </TouchableOpacity>

      {/* Invite code row */}
      <View style={styles.inviteRow}>
        <TouchableOpacity
          style={styles.inviteCopyArea}
          onPress={copyInviteCode}
          activeOpacity={0.7}
        >
          <Text style={styles.inviteLabel}>Invite code</Text>
          <Text style={styles.inviteCode}>{group.invite_code}</Text>
          <Text style={[styles.inviteCopy, copied && styles.inviteCopied]}>
            {copied ? "Copied ✓" : "tap to copy"}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.inviteShareBtn}
          onPress={shareInviteCode}
        >
          <Text style={styles.inviteShareText}>Share</Text>
        </TouchableOpacity>
      </View>

      {/* Members list (expanded) */}
      {expanded && (
        <View style={styles.membersList}>
          <View style={styles.membersDivider} />
          {membersLoading && !stats ? (
            <ActivityIndicator color="#7C6EF5" style={{ marginVertical: 12 }} />
          ) : membersError ? (
            <Text style={styles.groupMeta}>
              Could not load members: {membersError}
            </Text>
          ) : (
            <>
              <View style={styles.lbHeader}>
                <Text style={styles.lbTitle}>Today&apos;s leaderboard</Text>
                <Text style={styles.lbSubtitle}>least screen time wins</Text>
              </View>
              {ranked.map((member, i) => (
                <LeaderboardRow
                  key={member.id}
                  member={member}
                  rank={i + 1}
                  maxMinutes={maxMinutes}
                  currentUserId={currentUserId}
                  isAdmin={isAdmin}
                  onKick={(m) => onKick(group, m, loadLeaderboard)}
                />
              ))}
              {syncedCount === 0 && (
                <Text style={styles.groupMeta}>
                  Nobody has synced screen time today yet.
                </Text>
              )}
            </>
          )}
        </View>
      )}

      {/* Send a purchased preset message to the whole group */}
      <TouchableOpacity
        style={styles.sendBtn}
        onPress={() => onSendMessage(group)}
      >
        <Text style={styles.sendBtnText}>💬 Send message</Text>
      </TouchableOpacity>

      {/* Actions */}
      <View style={styles.cardActions}>
        {/* Only the group admin can set the goal */}
        {isAdmin && (
          <TouchableOpacity
            style={[styles.goalBtn, styles.cardActionBtn]}
            onPress={() => onSetGoal(group)}
          >
            <Text style={styles.goalBtnText}>Set goal</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={[styles.leaveBtn, styles.cardActionBtn]}
          onPress={() => onLeave(group)}
        >
          <Text style={styles.leaveBtnText}>Leave group</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ─── Modal ────────────────────────────────────────────────────────────────────
function ActionModal({
  visible,
  title,
  placeholder,
  onConfirm,
  onClose,
  confirmLabel = "Confirm",
  danger = false,
  hint,
  keyboardType = "default",
}) {
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    if (!value.trim()) return;
    setLoading(true);
    const success = await onConfirm(value.trim());
    setLoading(false);
    // brisi unos samo ako je uspjelo, da korisnik moze ispraviti gresku
    if (success) setValue("");
  };

  const handleClose = () => {
    setValue("");
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      {/* Pushes the bottom sheet above the keyboard */}
      <KeyboardAvoidingView style={styles.modalKeyboard} behavior="padding">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{title}</Text>
              <TouchableOpacity onPress={handleClose} style={styles.modalClose}>
                <Text style={styles.modalCloseText}>✕</Text>
              </TouchableOpacity>
            </View>
            {hint ? <Text style={styles.modalHint}>{hint}</Text> : null}
            <TextInput
              style={styles.modalInput}
              placeholder={placeholder}
              placeholderTextColor="#555"
              value={value}
              onChangeText={setValue}
              keyboardType={keyboardType}
              autoFocus
            />
            <TouchableOpacity
              style={[styles.modalBtn, danger && styles.modalBtnDanger]}
              onPress={handleConfirm}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" size="small" />
              ) : (
                <Text style={styles.modalBtnText}>{confirmLabel}</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

// ─── Send preset message modal ───────────────────────────────────────────────
const RARITY_COLORS = {
  common: "#9CA3AF",
  rare: "#60A5FA",
  legendary: "#F59E0B",
};

function SendMessageModal({ group, onClose }) {
  const [messages, setMessages] = useState(null);
  const [error, setError] = useState(null);
  const [sendingId, setSendingId] = useState(null);

  // Load the messages the user owns every time the modal opens
  useEffect(() => {
    if (!group) return;
    let cancelled = false;
    setMessages(null);
    setError(null);
    (async () => {
      try {
        const res = await authFetch(`/v1/notifications/get_users_owned`);
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data?.error || `Status ${res.status}`);
        if (!cancelled) setMessages(Array.isArray(data.data) ? data.data : []);
      } catch (err) {
        if (!cancelled) setError(err.message);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [group]);

  const send = async (msg) => {
    setSendingId(msg.id);
    try {
      // PresetNotification on the backend has no json tags, so the keys
      // must match the Go field names (GroupID, MessageId).
      const res = await authFetch(`/v1/notifications/send_preset`, {
        method: "POST",
        body: JSON.stringify({ GroupID: group.id, MessageId: msg.id }),
      });
      if (res.ok) {
        onClose();
        Alert.alert("Sent", `"${msg.message}" was sent to "${group.name}".`);
        return;
      }
      const data = await res.json().catch(() => ({}));
      Alert.alert(
        "Error",
        res.status === 403
          ? "You are not a member of this group."
          : data?.error || `Status ${res.status}`,
      );
    } catch (err) {
      Alert.alert("Error", err.message);
    } finally {
      setSendingId(null);
    }
  };

  const confirmSend = (msg) => {
    Alert.alert(
      "Send message",
      `Send "${msg.message}" to everyone in "${group.name}"? Sending costs points.`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Send", onPress: () => send(msg) },
      ],
    );
  };

  return (
    <Modal
      visible={group != null}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalBox}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>
              {group ? `Message ${group.name}` : "Send message"}
            </Text>
            <TouchableOpacity onPress={onClose} style={styles.modalClose}>
              <Text style={styles.modalCloseText}>✕</Text>
            </TouchableOpacity>
          </View>

          {error ? (
            <Text style={styles.modalHint}>
              Could not load your messages: {error}
            </Text>
          ) : messages == null ? (
            <ActivityIndicator color="#7C6EF5" style={{ marginVertical: 20 }} />
          ) : messages.length === 0 ? (
            <Text style={styles.modalHint}>
              You don&apos;t own any messages yet. Buy some in the Shop.
            </Text>
          ) : (
            <>
              <Text style={styles.modalHint}>
                Pick a message to send to all group members.
              </Text>
              <ScrollView
                style={styles.presetList}
                showsVerticalScrollIndicator={false}
              >
                {messages.map((msg) => {
                  const color =
                    RARITY_COLORS[msg.rarity] || RARITY_COLORS.common;
                  return (
                    <TouchableOpacity
                      key={msg.id}
                      style={[styles.presetItem, { borderLeftColor: color }]}
                      onPress={() => confirmSend(msg)}
                      disabled={sendingId != null}
                    >
                      <Text style={styles.presetText}>
                        &quot;{msg.message}&quot;
                      </Text>
                      {sendingId === msg.id ? (
                        <ActivityIndicator color="#7C6EF5" size="small" />
                      ) : (
                        <Text style={[styles.presetRarity, { color }]}>
                          {(msg.rarity || "common").toUpperCase()}
                        </Text>
                      )}
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function Groups() {
  const { groupsData, refetchGroups } = useAppData();
  const [groups, setGroups] = useState(groupsData);
  const [refreshing, setRefreshing] = useState(false);
  const [currentUserId, setCurrentUserId] = useState(null);

  useEffect(() => {
    getCurrentUserId().then(setCurrentUserId);
  }, []);

  // Modals
  const [showCreate, setShowCreate] = useState(false);
  const [showJoin, setShowJoin] = useState(false);
  // Group whose goal is being edited (null = goal modal closed)
  const [goalGroup, setGoalGroup] = useState(null);
  // Group a preset message is being sent to (null = modal closed)
  const [messageGroup, setMessageGroup] = useState(null);

  // ── Fetch groups ─────────────────────────────────────────────────────────────

  useEffect(() => {
    setGroups(groupsData);
  }, [groupsData]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await refetchGroups();
    setRefreshing(false);
  };
  // ── Create ───────────────────────────────────────────────────────────────────
  const handleCreate = async (name) => {
    const validationError = validateGroupName(name);
    if (validationError) {
      Alert.alert("Invalid name", validationError);
      return;
    }
    try {
      const res = await authFetch(
        `/v1/groups/create/${encodeURIComponent(name)}`,
        { method: "POST" },
      );
      if (res.ok) {
        setShowCreate(false);
        refetchGroups();
        return true;
      } else {
        const data = await res.json().catch(() => ({}));
        Alert.alert("Error", data?.error || `Status ${res.status}`);
      }
    } catch (err) {
      Alert.alert("Error", err.message);
    }
  };

  // ── Join ─────────────────────────────────────────────────────────────────────
  const handleJoin = async (code) => {
    const validationError = validateInviteCode(code);
    if (validationError) {
      Alert.alert("Invalid code", validationError);
      return;
    }
    try {
      const res = await authFetch(
        `/v1/groups/join/${encodeURIComponent(code)}`,
        { method: "POST" },
      );
      if (res.ok) {
        setShowJoin(false);
        refetchGroups();
        return true;
      } else {
        const data = await res.json().catch(() => ({}));
        Alert.alert("Error", data?.error || `Status ${res.status}`);
      }
    } catch (err) {
      Alert.alert("Error", err.message);
    }
  };

  // ── Leave ────────────────────────────────────────────────────────────────────

  const handleLeave = (group) => {
    Alert.alert(
      "Leave group",
      `Are you sure you want to leave "${group.name}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Leave",
          style: "destructive",
          onPress: async () => {
            try {
              const res = await authFetch(
                `/v1/groups/leave/${encodeURIComponent(group.id)}`,
                { method: "POST" },
              );
              if (res.ok) refetchGroups();
              else {
                const data = await res.json().catch(() => ({}));
                Alert.alert("Error", data?.error || `Status ${res.status}`);
              }
            } catch (err) {
              Alert.alert("Error", err.message);
            }
          },
        },
      ],
    );
  };

  // ── Kick ─────────────────────────────────────────────────────────────────────
  // onDone: ponovo ucitaj clanove te kartice nakon uspjesnog izbacivanja
  const handleKick = (group, member, onDone) => {
    Alert.alert(
      "Kick member",
      `Remove ${member.username || `User #${member.id}`} from "${group.name}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Kick",
          style: "destructive",
          onPress: async () => {
            try {
              const res = await authFetch(`/v1/groups/kick`, {
                method: "POST",
                body: JSON.stringify({
                  group_id: group.id,
                  user_to_kick_id: member.id,
                }),
              });
              if (res.ok) onDone?.();
              else {
                const data = await res.json().catch(() => ({}));
                Alert.alert(
                  "Error",
                  res.status === 403
                    ? "Only the group admin can kick members."
                    : data?.error || `Status ${res.status}`,
                );
              }
            } catch (err) {
              Alert.alert("Error", err.message);
            }
          },
        },
      ],
    );
  };

  // ── Group goal ───────────────────────────────────────────────────────────────
  const handleSetGoal = async (input) => {
    const hours = parseGroupGoal(input);
    try {
      const res = await authFetch(`/v1/groups/set_group_goal`, {
        method: "POST",
        body: JSON.stringify({ group_id: goalGroup.id, goal: hours }),
      });
      if (res.ok) {
        const name = goalGroup.name;
        setGoalGroup(null);
        Alert.alert(
          "Goal set",
          `"${name}" goal is now ${hours} h of screen time per day.`,
        );
        return true;
      }
      const data = await res.json().catch(() => ({}));
      Alert.alert(
        "Error",
        res.status === 403
          ? "Only the group admin can set the goal."
          : data?.error || `Status ${res.status}`,
      );
    } catch (err) {
      Alert.alert("Error", err.message);
    }
  };

  // ── UI ───────────────────────────────────────────────────────────────────────
  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Groups</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.headerBtn}
            onPress={() => setShowJoin(true)}
          >
            <Text style={styles.headerBtnText}>Join</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.headerBtn, styles.headerBtnPrimary]}
            onPress={() => setShowCreate(true)}
          >
            <Text style={[styles.headerBtnText, { color: "#fff" }]}>+ New</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Content */}
      {
        <ScrollView
          contentContainerStyle={[
            styles.scroll,
            groups.length === 0 && styles.scrollCenter,
          ]}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => handleRefresh()}
              tintColor="#7C6EF5"
            />
          }
        >
          {groups.length === 0 ? (
            <EmptyGroups
              onCreate={() => setShowCreate(true)}
              onJoin={() => setShowJoin(true)}
            />
          ) : (
            groups.map((group) => (
              <GroupCard
                key={group.id}
                group={group}
                currentUserId={currentUserId}
                onLeave={handleLeave}
                onKick={handleKick}
                onSetGoal={setGoalGroup}
                onSendMessage={setMessageGroup}
              />
            ))
          )}
        </ScrollView>
      }

      {/* Create modal */}
      <ActionModal
        visible={showCreate}
        title="Create group"
        placeholder="Group name"
        confirmLabel="Create"
        onConfirm={handleCreate}
        onClose={() => setShowCreate(false)}
      />

      {/* Join modal */}
      <ActionModal
        visible={showJoin}
        title="Join a group"
        placeholder="Invite code"
        confirmLabel="Join"
        onConfirm={handleJoin}
        onClose={() => setShowJoin(false)}
      />

      {/* Send preset message modal */}
      <SendMessageModal
        group={messageGroup}
        onClose={() => setMessageGroup(null)}
      />

      {/* Group goal modal */}
      <ActionModal
        visible={goalGroup != null}
        title={goalGroup ? `Goal for ${goalGroup.name}` : "Group goal"}
        hint="Daily screen time goal in hours. Members who stay under it get bonus points."
        placeholder="e.g. 2 or 1.5"
        confirmLabel="Save goal"
        keyboardType="decimal-pad"
        onConfirm={handleSetGoal}
        onClose={() => setGoalGroup(null)}
      />
    </View>
  );
}
