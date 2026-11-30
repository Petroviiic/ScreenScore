import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import { streakStyles as styles } from "@/assets/styles/home.styles";
import { useAppData } from "@/contexts/AppDataContext";

// last_week_average is in minutes
function formatMinutes(min) {
  const total = Math.max(0, Math.round(min || 0));
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

function plural(n, word) {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}

function showRules() {
  Alert.alert(
    "How streaks work",
    "Every day you spend less time on your phone than your daily target, your streak grows by one.\n\n" +
      "The target is your average daily screen time from last week.\n\n" +
      "Keeping your streak alive earns you shields 🛡. If you go over the target or miss days, the streak freezes and you can use shields to save it. Without enough shields the streak starts over.",
  );
}

export default function StreakCard({ style }) {
  const { streak, streakError, syncStreak, repairStreak } = useAppData();
  const [repairing, setRepairing] = useState(false);
  const [retrying, setRetrying] = useState(false);

  if (!streak?.data) {
    if (!streakError) return null;
    return (
      <View style={[styles.card, style]}>
        <Text style={styles.label}>Streak</Text>
        <Text style={styles.errorText}>
          Could not load your streak: {streakError}
        </Text>
        <TouchableOpacity
          disabled={retrying}
          onPress={async () => {
            setRetrying(true);
            await syncStreak();
            setRetrying(false);
          }}
        >
          <Text style={styles.retryText}>
            {retrying ? "Loading…" : "Try again"}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const { data, validation } = streak;
  const frozen = !!validation?.streak_frozen;
  const needed = validation?.shields_needed || 0;
  const canRepair = data.shield_count >= needed;

  const doRepair = async () => {
    setRepairing(true);
    try {
      const result = await repairStreak();
      if (result.validation?.streak_lost) {
        Alert.alert(
          "Streak reset",
          "You didn't have enough shields, so your streak started over. Stay under your target today to begin a new one!",
        );
      } else {
        Alert.alert(
          "Streak saved! 🔥",
          `You used ${plural(needed, "shield")}. Your ${plural(
            result.data?.current_streak ?? data.current_streak,
            "day",
          )} streak is safe.`,
        );
      }
    } catch (err) {
      Alert.alert("Error", err.message);
    } finally {
      setRepairing(false);
    }
  };

  const confirmRepair = () => {
    if (canRepair) {
      Alert.alert(
        "Repair streak",
        `Use ${plural(needed, "shield")} to save your ${plural(
          data.current_streak,
          "day",
        )} streak? You have ${data.shield_count} 🛡.`,
        [
          { text: "Cancel", style: "cancel" },
          { text: "Repair", onPress: doRepair },
        ],
      );
    } else {
      Alert.alert(
        "Start a new streak",
        `You need ${plural(needed, "shield")} but have ${data.shield_count}. Your streak and shields will be reset to 0.`,
        [
          { text: "Cancel", style: "cancel" },
          { text: "Start over", style: "destructive", onPress: doRepair },
        ],
      );
    }
  };

  return (
    <View style={[styles.card, frozen && styles.cardFrozen, style]}>
      <View style={styles.topRow}>
        <View style={[styles.flameWrap, frozen && styles.flameWrapFrozen]}>
          <Text style={styles.flame}>{frozen ? "🧊" : "🔥"}</Text>
        </View>
        <View style={styles.main}>
          <Text style={styles.label}>
            {frozen ? "Streak frozen" : "Current streak"}
          </Text>
          <View style={styles.countRow}>
            <Text style={styles.count}>{data.current_streak}</Text>
            <Text style={styles.countUnit}>
              {data.current_streak === 1 ? "day" : "days"}
            </Text>
          </View>
        </View>
        <TouchableOpacity style={styles.infoBtn} onPress={showRules}>
          <Text style={styles.infoText}>?</Text>
        </TouchableOpacity>
      </View>

      {validation?.is_new_record && !frozen && (
        <View style={styles.recordBadge}>
          <Text style={styles.recordText}>🏆 New personal record!</Text>
        </View>
      )}

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Best</Text>
          <Text style={styles.statValue}>
            {plural(data.all_time_high, "day")}
          </Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Shields</Text>
          <Text style={styles.statValue}>🛡 {data.shield_count}</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Daily target</Text>
          <Text style={styles.statValue}>
            {"< "}
            {formatMinutes(data.last_week_average)}
          </Text>
        </View>
      </View>

      {frozen && (
        <View style={styles.frozenBox}>
          <Text style={styles.frozenText}>
            {canRepair
              ? `You went over your target or missed a day. Use ${plural(
                  needed,
                  "shield",
                )} to keep your streak going.`
              : `You need ${plural(needed, "shield")} to save this streak but only have ${data.shield_count}.`}
          </Text>
          <TouchableOpacity
            style={[styles.repairBtn, !canRepair && styles.resetBtn]}
            onPress={confirmRepair}
            disabled={repairing}
          >
            {repairing ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Text style={styles.repairBtnText}>
                {canRepair ? `Repair with ${needed} 🛡` : "Start a new streak"}
              </Text>
            )}
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}
