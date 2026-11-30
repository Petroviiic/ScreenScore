import React, { useEffect, useRef } from "react";
import { View, Text, Animated, Easing } from "react-native";
import { avatarStyles as styles } from "@/assets/styles/home.styles";
import { useAppData } from "@/contexts/AppDataContext";

const HOUR = 60 * 60 * 1000;

// Avatar stages by today's screen time. "upTo" is the upper limit in ms.
export const AVATAR_STAGES = [
  {
    key: "thriving",
    name: "Thriving",
    emoji: "✨",
    upTo: 1 * HOUR,
    text: "Fresh, rested and full of energy. Keep it up!",
    color: "#4ADE80",
    skin: "#F4C9A0",
    cheeks: "#FF7A7A66",
    lid: 0,
    bags: null,
    mouth: "bigSmile",
  },
  {
    key: "healthy",
    name: "Healthy",
    emoji: "🙂",
    upTo: 2 * HOUR,
    text: "Looking good. Still plenty of energy left.",
    color: "#A3E635",
    skin: "#F0C49E",
    cheeks: "#FF7A7A33",
    lid: 0.1,
    bags: null,
    mouth: "smile",
  },
  {
    key: "tired",
    name: "Tired",
    emoji: "🥱",
    upTo: 3 * HOUR,
    text: "Your eyes are getting heavy. Time for a break?",
    color: "#FACC15",
    skin: "#E6C3A6",
    cheeks: null,
    lid: 0.38,
    bags: "#9C7462",
    mouth: "flat",
  },
  {
    key: "exhausted",
    name: "Exhausted",
    emoji: "😵‍💫",
    upTo: 5 * HOUR,
    text: "Dark circles are showing. Put the phone down for a while.",
    color: "#FB923C",
    skin: "#CFC4AA",
    cheeks: null,
    lid: 0.5,
    bags: "#7E6A6A",
    mouth: "frown",
  },
  {
    key: "zombie",
    name: "Zombie",
    emoji: "🧟",
    upTo: Infinity,
    text: "Braaains... You've turned into a phone zombie. Go outside!",
    color: "#E05555",
    skin: "#9DB88C",
    cheeks: null,
    lid: 0.3,
    bags: "#4A3F55",
    mouth: "zombie",
  },
];

export function getAvatarStage(ms) {
  const index = AVATAR_STAGES.findIndex((s) => (ms || 0) < s.upTo);
  return { index, stage: AVATAR_STAGES[index] };
}

function formatDuration(ms) {
  const totalMinutes = Math.max(1, Math.ceil(ms / 60000));
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

function Eye({ stage, size, left, small }) {
  const eye = size * 0.19;
  const pupil = eye * (small ? 0.3 : 0.48);
  const zombie = stage.key === "zombie";
  return (
    <View
      style={{
        position: "absolute",
        top: size * 0.36,
        left,
        width: eye,
        height: eye,
      }}
    >
      {/* Eye bags sit below the eye */}
      {stage.bags && (
        <View
          style={{
            position: "absolute",
            top: eye * 0.55,
            left: -eye * 0.12,
            width: eye * 1.24,
            height: eye * 0.75,
            borderBottomWidth: Math.max(2, eye * (zombie ? 0.24 : 0.18)),
            borderColor: stage.bags,
            borderBottomLeftRadius: eye,
            borderBottomRightRadius: eye,
          }}
        />
      )}
      <View
        style={{
          width: eye,
          height: eye,
          borderRadius: eye / 2,
          backgroundColor: zombie ? "#F4F1D0" : "#FFFFFF",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <View
          style={{
            width: pupil,
            height: pupil,
            borderRadius: pupil / 2,
            backgroundColor: zombie ? "#7A1F1F" : "#2B2340",
            marginTop: stage.lid > 0.3 ? eye * 0.2 : 0,
          }}
        />
        {/* Sparkle in healthy eyes */}
        {stage.lid < 0.2 && (
          <View
            style={{
              position: "absolute",
              top: eye * 0.24,
              left: eye * 0.52,
              width: eye * 0.16,
              height: eye * 0.16,
              borderRadius: eye,
              backgroundColor: "#FFFFFF",
            }}
          />
        )}
        {/* Heavy eyelid */}
        {stage.lid > 0 && (
          <View
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: eye * stage.lid,
              backgroundColor: stage.skin,
              borderBottomWidth: 1.5,
              borderColor: "#00000033",
            }}
          />
        )}
      </View>
    </View>
  );
}

function Mouth({ type, size }) {
  const w = size * 0.3;
  const t = Math.max(2, size * 0.035);
  const base = {
    position: "absolute",
    top: size * 0.64,
    left: (size - w) / 2,
    width: w,
    borderColor: "#5A2E2E",
  };
  switch (type) {
    case "bigSmile":
      return (
        <View
          style={{
            ...base,
            height: w * 0.5,
            backgroundColor: "#7A2E3A",
            borderBottomLeftRadius: w,
            borderBottomRightRadius: w,
            overflow: "hidden",
          }}
        >
          <View
            style={{
              height: w * 0.14,
              backgroundColor: "#FFFFFF",
            }}
          />
        </View>
      );
    case "smile":
      return (
        <View
          style={{
            ...base,
            height: w * 0.4,
            borderBottomWidth: t,
            borderBottomLeftRadius: w,
            borderBottomRightRadius: w,
          }}
        />
      );
    case "flat":
      return (
        <View
          style={{
            ...base,
            top: size * 0.72,
            left: (size - w * 0.7) / 2,
            width: w * 0.7,
            height: t,
            borderRadius: t,
            backgroundColor: "#5A2E2E",
          }}
        />
      );
    case "frown":
      return (
        <View
          style={{
            ...base,
            top: size * 0.71,
            height: w * 0.35,
            borderTopWidth: t,
            borderTopLeftRadius: w,
            borderTopRightRadius: w,
          }}
        />
      );
    case "zombie":
    default:
      // Crooked open mouth with a single tooth
      return (
        <View
          style={{
            ...base,
            top: size * 0.68,
            height: w * 0.34,
            backgroundColor: "#3B1E2A",
            borderRadius: w * 0.12,
            transform: [{ rotate: "-8deg" }],
            alignItems: "flex-start",
            paddingLeft: w * 0.22,
          }}
        >
          <View
            style={{
              width: w * 0.16,
              height: w * 0.14,
              backgroundColor: "#F4F1D0",
            }}
          />
        </View>
      );
  }
}

// The face itself, drawn with plain views so it scales to any size.
export function AvatarFace({ stage, size = 120, animated = true }) {
  const bob = useRef(new Animated.Value(0)).current;
  const zombie = stage.key === "zombie";

  useEffect(() => {
    if (!animated) return;
    // Lively bounce when healthy, slow sway when worn out
    const duration = zombie ? 1800 : stage.lid > 0.3 ? 1500 : 900;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(bob, {
          toValue: 1,
          duration,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(bob, {
          toValue: 0,
          duration,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [animated, bob, stage, zombie]);

  const move = zombie
    ? {
        rotate: bob.interpolate({
          inputRange: [0, 1],
          outputRange: ["-6deg", "6deg"],
        }),
      }
    : {
        translateY: bob.interpolate({
          inputRange: [0, 1],
          outputRange: [0, stage.lid > 0.3 ? size * 0.02 : -size * 0.05],
        }),
      };

  const eyeGap = size * 0.24;
  const eye = size * 0.19;

  return (
    <Animated.View
      style={{ width: size, height: size, transform: animated ? [move] : [] }}
    >
      <View
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: stage.skin,
          borderWidth: Math.max(2, size * 0.025),
          borderColor: "#00000026",
        }}
      >
        {/* Hair tuft */}
        <View
          style={{
            position: "absolute",
            top: -size * 0.04,
            left: size * 0.38,
            width: size * 0.24,
            height: size * 0.14,
            borderTopLeftRadius: size,
            borderTopRightRadius: size,
            backgroundColor: zombie ? "#4B5A3A" : "#3B2A20",
            transform: [{ rotate: zombie ? "18deg" : "-10deg" }],
          }}
        />
        {/* Zombie forehead stitches */}
        {zombie && (
          <View
            style={{
              position: "absolute",
              top: size * 0.17,
              left: size * 0.56,
              width: size * 0.22,
              height: 2,
              backgroundColor: "#4A3F55",
              transform: [{ rotate: "-20deg" }],
            }}
          >
            {[0.2, 0.5, 0.8].map((p) => (
              <View
                key={p}
                style={{
                  position: "absolute",
                  left: size * 0.22 * p,
                  top: -size * 0.03,
                  width: 2,
                  height: size * 0.06,
                  backgroundColor: "#4A3F55",
                }}
              />
            ))}
          </View>
        )}
        <Eye stage={stage} size={size} left={eyeGap} />
        <Eye
          stage={stage}
          size={size}
          left={size - eyeGap - eye}
          small={zombie}
        />
        {stage.cheeks && (
          <>
            <View
              style={{
                position: "absolute",
                top: size * 0.56,
                left: size * 0.12,
                width: size * 0.14,
                height: size * 0.09,
                borderRadius: size,
                backgroundColor: stage.cheeks,
              }}
            />
            <View
              style={{
                position: "absolute",
                top: size * 0.56,
                right: size * 0.12,
                width: size * 0.14,
                height: size * 0.09,
                borderRadius: size,
                backgroundColor: stage.cheeks,
              }}
            />
          </>
        )}
        <Mouth type={stage.mouth} size={size} />
      </View>
    </Animated.View>
  );
}

// Home screen card: the avatar for today's screen time and the next stage.
export default function AvatarCard({ style }) {
  const { weekData, todayIndex } = useAppData();
  if (!weekData?.length) return null;

  const todayMs = weekData[todayIndex]?.totalMs || 0;
  const { index, stage } = getAvatarStage(todayMs);
  const next = AVATAR_STAGES[index + 1];

  return (
    <View style={[styles.card, style]}>
      <View style={styles.topRow}>
        <View style={[styles.faceWrap, { borderColor: stage.color + "55" }]}>
          <AvatarFace stage={stage} size={92} />
        </View>
        <View style={styles.info}>
          <Text style={styles.label}>Your avatar</Text>
          <Text style={[styles.stageName, { color: stage.color }]}>
            {stage.name} {stage.emoji}
          </Text>
          <Text style={styles.stageText}>{stage.text}</Text>
        </View>
      </View>

      {/* Stage track */}
      <View style={styles.track}>
        {AVATAR_STAGES.map((s, i) => (
          <View
            key={s.key}
            style={[
              styles.trackStep,
              i <= index && { backgroundColor: s.color },
            ]}
          />
        ))}
      </View>
      <View style={styles.trackLabels}>
        <Text style={styles.trackLabel}>Thriving</Text>
        <Text style={styles.trackLabel}>Zombie</Text>
      </View>

      <Text style={styles.hint}>
        {next
          ? `${formatDuration(stage.upTo - todayMs)} more screen time today and you'll look ${next.name.toLowerCase()}.`
          : "Your avatar recovers tomorrow if you spend less time on your phone."}
      </Text>
    </View>
  );
}
