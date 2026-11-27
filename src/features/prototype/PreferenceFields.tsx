import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BodyText, Heading } from '../../components/Screen';
import { colors, controls, spacing, typography } from '../../theme/window-seat';
import { journeys, type Journey, type Preferences } from './fixtures';
import { usePrototype } from './PrototypeProvider';

type ChoiceProps = {
  label: string;
  description?: string;
  checked: boolean;
  disabled?: boolean;
  onPress: () => void;
};

export function Choice({ label, description, checked, disabled, onPress }: ChoiceProps) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityLabel={label}
      accessibilityHint={description}
      accessibilityState={{ checked, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[styles.choice, checked ? styles.checked : null]}>
      <View style={styles.radio}>{checked ? <View style={styles.dot} /> : null}</View>
      <View style={styles.copy}>
        <Text style={styles.label}>{label}</Text>
        {description ? <BodyText tone="muted">{description}</BodyText> : null}
      </View>
    </Pressable>
  );
}

const journeyIds = ['connect', 'grow', 'explore'] as const;
const comfortOptions = [
  { id: 'gentle', label: 'Start gently' },
  { id: 'stretch', label: 'Try a small stretch' },
] as const;
const timeOptions = [
  { id: 5, label: 'Up to 5 minutes' },
  { id: 15, label: 'Up to 15 minutes' },
] as const;

type JourneyChoicesProps = {
  selected: Journey;
  onSelect: (journey: Journey) => void;
  disabled?: boolean;
};

export function JourneyChoices({ selected, onSelect, disabled }: JourneyChoicesProps) {
  return (
    <View style={styles.options} accessibilityRole="radiogroup">
      {journeyIds.map((id) => (
        <Choice
          key={id}
          label={journeys[id].name}
          description={journeys[id].description}
          checked={id === selected}
          disabled={disabled}
          onPress={() => onSelect(id)}
        />
      ))}
    </View>
  );
}

type Pace = Pick<Preferences, 'comfort' | 'minutes'>;

export function PaceFields({
  pace,
  onChange,
  disabled,
}: { pace: Pace; onChange: (pace: Pace) => void; disabled?: boolean }) {
  return (
    <>
      <View style={styles.options} accessibilityRole="radiogroup" accessibilityLabel="Comfort">
        <Heading section>Comfort</Heading>
        {comfortOptions.map(({ id, label }) => (
          <Choice key={id} label={label} checked={pace.comfort === id} disabled={disabled}
            onPress={() => onChange({ ...pace, comfort: id })} />
        ))}
      </View>
      <View style={styles.options} accessibilityRole="radiogroup" accessibilityLabel="Time">
        <Heading section>Time</Heading>
        {timeOptions.map(({ id, label }) => (
          <Choice key={id} label={label} checked={pace.minutes === id} disabled={disabled}
            onPress={() => onChange({ ...pace, minutes: id })} />
        ))}
      </View>
    </>
  );
}

export function SaveNotice() {
  const { saveFailed } = usePrototype();
  return saveFailed ? (
    <Text style={styles.notice} accessibilityRole="alert" accessibilityLiveRegion="polite">
      That change couldn’t be saved. You can try again.
    </Text>
  ) : null;
}

const styles = StyleSheet.create({
  options: { gap: spacing.small },
  choice: {
    minHeight: controls.minTarget,
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.divider,
    borderRadius: controls.radius,
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.control,
    gap: spacing.control,
  },
  checked: {
    backgroundColor: colors.plumWash,
    borderColor: colors.action,
  },
  radio: {
    width: 19,
    height: 19,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.action,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: colors.action,
  },
  copy: { flex: 1, gap: spacing.tight },
  label: { ...typography.body, fontWeight: '600', color: colors.ink },
  notice: { ...typography.label, color: colors.action },
});
