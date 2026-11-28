import type { ReactNode } from 'react';
import { Image, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { AppIcon } from '../../components/AppIcon';
import { BodyText, useDisplayFont } from '../../components/Screen';
import { Button } from '../../components/reacticx/Button';
import { card, colors, spacing, typography } from '../../theme/honey';
import { bearPortraits, journeyColors } from './BearArt';
import { initialPace, journeys, type Journey, type Preferences } from './fixtures';
import { usePrototype } from './PrototypeProvider';

type ChoiceProps = {
  label: string;
  description?: string;
  checked: boolean;
  disabled?: boolean;
  onPress: () => void;
  leading?: ReactNode;
  style?: StyleProp<ViewStyle>;
};

export function Choice({ label, description, checked, disabled, onPress, leading, style }: ChoiceProps) {
  const displayFont = useDisplayFont();
  return (
    <Button
      accessibilityRole="radio"
      accessibilityLabel={label}
      accessibilityHint={description}
      accessibilityState={{ checked, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[styles.choice, style, checked ? styles.checked : null]}>
      {leading}
      <View style={styles.copy}>
        <Text style={[styles.label, displayFont]}>{label}</Text>
        {description ? <BodyText tone="muted">{description}</BodyText> : null}
      </View>
      <View style={[styles.radio, checked ? styles.checkedRadio : null]}>
        {checked ? <AppIcon name="check" color={colors.ink} size={16} /> : null}
      </View>
    </Button>
  );
}

const journeyIds = ['connect', 'grow', 'explore'] as const;

export function JourneyChoices({ selected, onSelect, disabled }: {
  selected: Journey | null;
  onSelect: (journey: Journey) => void;
  disabled?: boolean;
}) {
  return (
    <View style={styles.options} accessibilityRole="radiogroup" accessibilityLabel="Journey">
      {journeyIds.map((id) => (
        <Choice key={id} label={journeys[id].name} description={journeys[id].description} checked={id === selected}
          disabled={disabled} onPress={() => onSelect(id)} style={{ backgroundColor: journeyColors[id] }}
          leading={<Image source={bearPortraits[id]} style={styles.portrait} resizeMode="contain" accessible={false} />} />
      ))}
    </View>
  );
}

type Pace = Pick<Preferences, 'comfort' | 'minutes'>;
const paceOptions = [
  { label: 'Tiny Steps', description: 'Gentle and approachable.', value: initialPace },
  { label: 'Steady Steps', description: 'A small challenge, up to 5 minutes.', value: { comfort: 'stretch', minutes: 5 } },
  { label: 'Big Steps', description: 'A bigger stretch, up to 15 minutes.', value: { comfort: 'stretch', minutes: 15 } },
] as const;

export function PaceFields({ pace, onChange, disabled }: {
  pace: Pace;
  onChange: (pace: Pace) => void;
  disabled?: boolean;
}) {
  const selected = pace.comfort === 'gentle' ? 0 : pace.minutes === 5 ? 1 : 2;
  return (
    <View style={styles.options} accessibilityRole="radiogroup" accessibilityLabel="Step size">
      {paceOptions.map(({ label, description, value }, index) => (
        <Choice key={label} label={label} description={description} checked={selected === index} disabled={disabled}
          onPress={() => onChange(value)} leading={
            <View style={styles.paceIcon}>
              <AppIcon name="bars" color={selected === index ? '#996308' : colors.action} size={26} />
            </View>
          } />
      ))}
    </View>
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
  options: { gap: spacing.control },
  choice: {
    ...card,
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.control,
    gap: spacing.control,
  },
  checked: { borderColor: colors.honeyEdge },
  radio: {
    width: 25,
    height: 25,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: '#CFB49F',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkedRadio: { backgroundColor: colors.amber, borderColor: colors.honeyEdge },
  portrait: { width: 72, height: 80, alignSelf: 'flex-end', marginBottom: -spacing.control },
  paceIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: colors.honeyWash,
    justifyContent: 'center',
    alignItems: 'center',
  },
  copy: { flex: 1, minWidth: 0, gap: spacing.tight },
  label: { ...typography.body, fontSize: 19, lineHeight: 24, color: colors.ink },
  notice: { ...typography.label, color: colors.action },
});
