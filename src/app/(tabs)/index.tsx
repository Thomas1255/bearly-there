import { ActionLink } from '../../components/ActionLink';
import { Screen } from '../../components/Screen';

export default function TodayScreen() {
  return (
    <Screen title="Bearly There" description="A little braver. A little better. One day at a time.">
      <ActionLink href="/journeys" label="Explore the journeys" />
    </Screen>
  );
}
