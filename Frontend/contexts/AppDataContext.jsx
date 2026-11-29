import { createContext, useContext, useState } from "react";
import * as SecureStore from "expo-secure-store";
import { NativeModules } from "react-native";
import * as Application from "expo-application";

const { ScreenTimeModule } = NativeModules;
const API_BASE = "https://shenika-ovarian-unpiratically.ngrok-free.dev";
const AppDataContext = createContext(null);

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DAY_FULL = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const DAY_MS = 1000 * 60 * 60 * 24;

// Monday-Sunday dates of the current week
function getWeekDays() {
  const today = new Date();
  const dayOfWeek = today.getDay();
  const daysFromMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
  const monday = new Date(today);
  monday.setDate(today.getDate() - daysFromMonday);
  monday.setHours(0, 0, 0, 0);
  const days = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    days.push(d);
  }
  return days;
}

export default function AppDataProvider({ children }) {
  const [isReady, setIsReady] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [weekData, setWeekData] = useState([]);
  const [todayIndex, setTodayIndex] = useState(0);
  const [hasPermission, setHasPermission] = useState(false);
  const [groupsData, setGroupsData] = useState([]);
  // { data: streak_data, validation: streak_validation } from /v1/streak/*
  const [streak, setStreak] = useState(null);
  const [streakError, setStreakError] = useState(null);

  async function initializeApp() {
    const token = await SecureStore.getItemAsync("jwt_token");

    if (!token) {
      setIsAuthenticated(false);
      setIsReady(true);
      return;
    }

    // validate token i screentime u paralelu
    const [validateRes] = await Promise.allSettled([
      fetch(`${API_BASE}/v1/users/validate_token`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      }),
      fetchScreenTimeData(token, true),
      fetchGroups(token),
      syncStreak(token),
    ]);

    if (validateRes.status === "fulfilled") {
      setIsAuthenticated(validateRes.value.ok);
    } else {
      setIsAuthenticated(false);
    }

    setIsReady(true);
  }

  async function fetchScreenTimeData(token, sync = false) {
    try {
      const granted = await ScreenTimeModule.checkPermission();
      setHasPermission(granted);
      if (!granted) return;

      const stats = await ScreenTimeModule.getWeeklyStats();
      if (!stats) return;

      if (sync) syncToBackend(stats, token);

      const result = await buildWeek();

      const today = new Date();
      const todayDay = today.getDay();
      const todayIdx = todayDay === 0 ? 6 : todayDay - 1;
      setTodayIndex(todayIdx);
      setWeekData(result);
    } catch (err) {
      console.error("fetchScreenTimeData error:", err);
    }
  }

  // Builds the 7 days (Mon-Sun) of the current week. getDayStats returns the
  // total of ALL apps for the day, not only the top apps list.
  async function buildWeek() {
    const days = getWeekDays();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const result = [];
    for (let i = 0; i < 7; i++) {
      const date = days[i];
      if (date > today) {
        result.push({
          date,
          dayLabel: DAYS[i],
          dayFull: DAY_FULL[i],
          totalMs: 0,
          apps: [],
          isFuture: true,
        });
        continue;
      }

      const daysAgo = Math.round((today - date) / DAY_MS);
      let apps;
      let totalMs;
      if (ScreenTimeModule.getDayStats) {
        const day = await ScreenTimeModule.getDayStats(daysAgo);
        apps = day?.apps || [];
        totalMs = day?.totalMs || 0;
      } else {
        // Older native build without getDayStats (until the app is rebuilt)
        apps = (await ScreenTimeModule.getAppsForDay(daysAgo)) || [];
        totalMs = apps.reduce((sum, a) => sum + a.totalTimeMs, 0);
      }

      result.push({
        date,
        dayLabel: DAYS[i],
        dayFull: DAY_FULL[i],
        totalMs,
        apps,
        isFuture: false,
      });
    }
    return result;
  }

  async function syncToBackend(stats, token) {
    try {
      const deviceId = Application.getAndroidId();
      await fetch(`${API_BASE}/v1/stats/sync-stats`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          screen_time: Math.floor(stats.totalTimeMs / 60000),
          recorded_at: new Date().toISOString(),
          device_id: deviceId,
        }),
      });
    } catch (err) {
      console.log("Sync error:", err);
    }
  }

  async function refetchScreenTime() {
    const token = await SecureStore.getItemAsync("jwt_token");
    await fetchScreenTimeData(token);
  }

  async function fetchGroups(token) {
    try {
      const res = await fetch(`${API_BASE}/v1/groups/get_user_groups`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      if (res.ok) {
        const data = await res.json();
        setGroupsData(Array.isArray(data.data) ? data.data : []);
      }
    } catch (err) {
      console.log("fetchGroups error:", err);
    }
  }

  // The backend updates the streak at most once per day; calling sync again
  // on the same day just returns the current state.
  async function streakRequest(path, token) {
    const res = await fetch(`${API_BASE}/v1/streak/${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(body?.error || `Status ${res.status}`);
    const result = {
      data: body.data?.streak_data ?? null,
      validation: body.data?.streak_validation ?? null,
    };
    setStreak(result);
    setStreakError(null);
    return result;
  }

  async function syncStreak(token) {
    try {
      const t = token ?? (await SecureStore.getItemAsync("jwt_token"));
      if (!t) return null;
      return await streakRequest("sync", t);
    } catch (err) {
      setStreakError(err.message);
      return null;
    }
  }

  // Uses shields to unfreeze the streak. If there are not enough shields the
  // backend resets the streak (and shields) to 0.
  async function repairStreak() {
    const token = await SecureStore.getItemAsync("jwt_token");
    return streakRequest("repair", token);
  }

  // There is no logout route on the backend, so logging out only clears the
  // saved token and the data loaded for this user.
  async function logout() {
    await Promise.all([
      SecureStore.deleteItemAsync("jwt_token"),
      SecureStore.deleteItemAsync("username"),
    ]);
    setIsAuthenticated(false);
    setWeekData([]);
    setGroupsData([]);
    setStreak(null);
    setStreakError(null);
  }

  async function refetchGroups() {
    const token = await SecureStore.getItemAsync("jwt_token");
    await fetchGroups(token);
  }

  return (
    <AppDataContext.Provider
      value={{
        isReady,
        isAuthenticated,
        weekData,
        todayIndex,
        hasPermission,
        groupsData,
        streak,
        streakError,
        syncStreak,
        repairStreak,
        initializeApp,
        logout,
        refetchScreenTime,
        refetchGroups,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export const useAppData = () => useContext(AppDataContext);
