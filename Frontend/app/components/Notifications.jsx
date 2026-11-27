import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  ScrollView,
  ActivityIndicator,
  AppState,
  Alert,
} from "react-native";
import * as SecureStore from "expo-secure-store";
import { useFocusEffect } from "@react-navigation/native";
import { notificationStyles as styles } from "@/assets/styles/home.styles";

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

function formatDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const hh = String(d.getHours()).padStart(2, "0");
  const min = String(d.getMinutes()).padStart(2, "0");
  return `${dd}.${mm}. ${hh}:${min}`;
}

function NotificationItem({ item, onRead }) {
  const [marking, setMarking] = useState(false);

  const handleRead = async () => {
    setMarking(true);
    await onRead(item);
    setMarking(false);
  };

  return (
    <View style={styles.item}>
      <View style={styles.itemBody}>
        {item.notification_type ? (
          <Text style={styles.itemType}>{item.notification_type}</Text>
        ) : null}
        <Text style={styles.itemMessage}>{item.message}</Text>
        <View style={styles.itemFooter}>
          <Text style={styles.itemDate}>{formatDate(item.created_at)}</Text>
          {item.points_earned > 0 && (
            <Text style={styles.itemPoints}>+{item.points_earned} pts</Text>
          )}
        </View>
      </View>
      <TouchableOpacity
        style={styles.readBtn}
        onPress={handleRead}
        disabled={marking}
      >
        {marking ? (
          <ActivityIndicator color="#7C6EF5" size="small" />
        ) : (
          <Text style={styles.readBtnText}>✓</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

// Bell button with the unread count; opens the list of unread notifications.
export default function NotificationBell() {
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchUnread = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await authFetch(`/v1/notifications/get_unread`);
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || `Status ${res.status}`);
      // Backend returns null when there are no notifications
      setNotifications(Array.isArray(data.data) ? data.data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Refresh when the tab gets focus and when the app returns to foreground
  useFocusEffect(
    useCallback(() => {
      fetchUnread();
    }, [fetchUnread]),
  );

  useEffect(() => {
    const sub = AppState.addEventListener("change", (state) => {
      if (state === "active") fetchUnread();
    });
    return () => sub.remove();
  }, [fetchUnread]);

  const markAsRead = async (item) => {
    try {
      const res = await authFetch(`/v1/notifications/mark_as_read/${item.id}`, {
        method: "POST",
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        Alert.alert("Error", data?.error || `Status ${res.status}`);
        return;
      }
      setNotifications((list) => list.filter((n) => n.id !== item.id));
    } catch (err) {
      Alert.alert("Error", err.message);
    }
  };

  const markAllAsRead = async () => {
    // Backend has no "mark all" route, so mark them one by one
    await Promise.all(notifications.map(markAsRead));
  };

  const count = notifications.length;

  return (
    <>
      <TouchableOpacity
        style={styles.bell}
        onPress={() => {
          setOpen(true);
          fetchUnread();
        }}
        activeOpacity={0.75}
      >
        <Text style={styles.bellIcon}>🔔</Text>
        {count > 0 && (
          <View style={styles.bellBadge}>
            <Text style={styles.bellBadgeText}>
              {count > 99 ? "99+" : count}
            </Text>
          </View>
        )}
      </TouchableOpacity>

      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={() => setOpen(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.sheet}>
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>Notifications</Text>
              {count > 0 && (
                <TouchableOpacity onPress={markAllAsRead}>
                  <Text style={styles.markAll}>Mark all read</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity
                onPress={() => setOpen(false)}
                style={styles.closeBtn}
              >
                <Text style={styles.closeText}>✕</Text>
              </TouchableOpacity>
            </View>

            {loading && count === 0 ? (
              <ActivityIndicator color="#7C6EF5" style={styles.spinner} />
            ) : error && count === 0 ? (
              <Text style={styles.emptyText}>
                Could not load notifications: {error}
              </Text>
            ) : count === 0 ? (
              <View style={styles.empty}>
                <Text style={styles.emptyIcon}>📭</Text>
                <Text style={styles.emptyText}>
                  You&apos;re all caught up. No unread notifications.
                </Text>
              </View>
            ) : (
              <ScrollView
                style={styles.list}
                showsVerticalScrollIndicator={false}
              >
                {notifications.map((item) => (
                  <NotificationItem
                    key={item.id}
                    item={item}
                    onRead={markAsRead}
                  />
                ))}
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>
    </>
  );
}
