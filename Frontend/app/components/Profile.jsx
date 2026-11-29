import React, { useState, useCallback, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Alert,
  Linking,
  ActivityIndicator,
} from "react-native";
import * as SecureStore from "expo-secure-store";
import * as Application from "expo-application";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { profileStyles as styles } from "@/assets/styles/home.styles";
import { useAppData } from "@/contexts/AppDataContext";

// Last profile read from SecureStore, so a remount renders without waiting
let cachedProfile = null;

// The JWT only carries the user id ("sub"); the username is saved at login.
async function readProfile() {
  const [token, username] = await Promise.all([
    SecureStore.getItemAsync("jwt_token"),
    SecureStore.getItemAsync("username"),
  ]);
  let id = null;
  try {
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = payload + "=".repeat((4 - (payload.length % 4)) % 4);
    const sub = JSON.parse(atob(padded)).sub;
    id = sub != null ? Number(sub) : null;
  } catch {
    // token missing or malformed
  }
  return { id, username };
}

function formatDuration(ms) {
  const totalMinutes = Math.floor((ms || 0) / 60000);
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

function StatTile({ label, value }) {
  return (
    <View style={styles.statTile}>
      <Text style={styles.statValue} numberOfLines={1} adjustsFontSizeToFit>
        {value}
      </Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function SettingsRow({ icon, title, subtitle, onPress, right, danger }) {
  return (
    <TouchableOpacity
      style={styles.row}
      onPress={onPress}
      disabled={!onPress}
      activeOpacity={0.7}
    >
      <View style={[styles.rowIcon, danger && styles.rowIconDanger]}>
        <Text style={styles.rowIconText}>{icon}</Text>
      </View>
      <View style={styles.rowBody}>
        <Text style={[styles.rowTitle, danger && styles.rowTitleDanger]}>
          {title}
        </Text>
        {subtitle ? <Text style={styles.rowSubtitle}>{subtitle}</Text> : null}
      </View>
      {right}
    </TouchableOpacity>
  );
}

export default function Profile() {
  const navigation = useNavigation();
  const { weekData, todayIndex, groupsData, streak, hasPermission, logout } =
    useAppData();
  const [profile, setProfile] = useState(
    cachedProfile ?? { id: null, username: null },
  );
  const [loggingOut, setLoggingOut] = useState(false);

  const refreshProfile = useCallback(() => {
    readProfile().then((p) => {
      cachedProfile = p;
      // Skip the re-render when nothing changed
      setProfile((prev) =>
        prev.id === p.id && prev.username === p.username ? prev : p,
      );
    });
  }, []);

  // The tab is mounted in the background (lazy: false), so load right away
  // and refresh again on focus in case the user changed since.
  useEffect(refreshProfile, [refreshProfile]);
  useFocusEffect(refreshProfile);

  const name = profile.username || (profile.id ? `User #${profile.id}` : "—");
  const weekTotal = weekData.reduce((s, d) => s + (d.totalMs || 0), 0);
  const todayMs = weekData[todayIndex]?.totalMs || 0;
  const streakData = streak?.data;

  const openUsageSettings = () =>
    Linking.sendIntent("android.settings.USAGE_ACCESS_SETTINGS").catch(() =>
      Linking.openSettings(),
    );

  const confirmLogout = () => {
    Alert.alert("Log out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Log out",
        style: "destructive",
        onPress: async () => {
          setLoggingOut(true);
          try {
            await logout();
            cachedProfile = null;
            // "/" also matches the Home tab, so reset the root stack to the
            // login screen (app/index.jsx) instead of navigating by path.
            const rootNav = navigation.getParent() ?? navigation;
            rootNav.reset({ index: 0, routes: [{ name: "index" }] });
          } catch (err) {
            setLoggingOut(false);
            Alert.alert("Error", err.message);
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#0F0F14" />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{name[0]?.toUpperCase()}</Text>
          </View>
          <Text style={styles.name}>{name}</Text>
          {profile.id != null && (
            <Text style={styles.userId}>ID #{profile.id}</Text>
          )}
        </View>

        {/* Stats */}
        <Text style={styles.sectionTitle}>Overview</Text>
        <View style={styles.statsGrid}>
          <StatTile label="Today" value={formatDuration(todayMs)} />
          <StatTile label="This week" value={formatDuration(weekTotal)} />
          <StatTile label="Groups" value={String(groupsData.length)} />
        </View>
        <View style={styles.statsGrid}>
          <StatTile
            label="Streak"
            value={streakData ? `🔥 ${streakData.current_streak}` : "—"}
          />
          <StatTile
            label="Best streak"
            value={streakData ? String(streakData.all_time_high) : "—"}
          />
          <StatTile
            label="Shields"
            value={streakData ? `🛡 ${streakData.shield_count}` : "—"}
          />
        </View>

        {/* Settings */}
        <Text style={styles.sectionTitle}>Settings</Text>
        <View style={styles.card}>
          <SettingsRow
            icon="📊"
            title="Usage access"
            subtitle={
              hasPermission
                ? "Granted. ScreenScore can read your screen time."
                : "Not granted. Tap to allow it in settings."
            }
            onPress={openUsageSettings}
            right={
              <View
                style={[
                  styles.statusPill,
                  hasPermission ? styles.statusOn : styles.statusOff,
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    hasPermission ? styles.statusTextOn : styles.statusTextOff,
                  ]}
                >
                  {hasPermission ? "ON" : "OFF"}
                </Text>
              </View>
            }
          />
          <View style={styles.divider} />
          <SettingsRow
            icon="🔔"
            title="Notification settings"
            subtitle="Manage ScreenScore notifications"
            onPress={() => Linking.openSettings()}
            right={<Text style={styles.chevron}>›</Text>}
          />
        </View>

        <View style={[styles.card, styles.logoutCard]}>
          <SettingsRow
            icon="⎋"
            title="Log out"
            danger
            onPress={loggingOut ? undefined : confirmLogout}
            right={
              loggingOut ? (
                <ActivityIndicator color="#E05555" size="small" />
              ) : null
            }
          />
        </View>

        <Text style={styles.version}>
          ScreenScore v{Application.nativeApplicationVersion ?? "1.0.0"}
        </Text>
      </ScrollView>
    </View>
  );
}
