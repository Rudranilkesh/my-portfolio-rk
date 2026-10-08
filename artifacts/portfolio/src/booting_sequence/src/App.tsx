import BootSequence from './components/BootSequence';

type BootingAnimationProps = {
  onComplete?: () => void;
};

const noop = () => undefined;

export default function App({ onComplete = noop }: BootingAnimationProps) {
  return (
    <div className="min-h-screen text-black font-sans overflow-hidden">
      <BootSequence onComplete={onComplete} />
    </div>
  );
}
