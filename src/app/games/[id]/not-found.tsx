import { NotFoundView } from '../../_components/NotFoundView';

export default function GameNotFound() {
  return (
    <NotFoundView
      title="This game isn't in the lobby"
      description="It may have been removed, or the link has a typo."
    />
  );
}
