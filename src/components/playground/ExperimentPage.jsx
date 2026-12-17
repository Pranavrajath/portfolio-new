import { lazy, Suspense } from 'react';
import { useParams } from 'react-router-dom';
import Dialog from '@/components/common/Dialog';
import NotFound from '@/pages/NotFound';
import { getExperiment } from '@/data/experiments';
import TicTacToe from './TicTacToe';
import RockPaperScissors from './RockPaperScissors';
import OtpInput from './OtpInput';
import Captcha from './Captcha';

const QrGenerator = lazy(() => import('./QrGenerator'));
const QrScanner = lazy(() => import('./QrScanner'));

const TOYS = {
  'tic-tac-toe': TicTacToe,
  'qr-generator': QrGenerator,
  'qr-scanner': QrScanner,
  'rock-paper-scissors': RockPaperScissors,
  'otp-input': OtpInput,
  captcha: Captcha,
};

export default function ExperimentPage({ onClose }) {
  const { slug } = useParams();
  const experiment = getExperiment(slug);
  const Toy = TOYS[slug];
  if (!experiment || !Toy) return <NotFound />;
  return (
    <Dialog label={experiment.title} onClose={onClose}>
      <div className="experiment">
        <h2>{experiment.title}</h2>
        <p>{experiment.text}</p>
        <Suspense fallback={<p>Loading…</p>}><Toy /></Suspense>
      </div>
    </Dialog>
  );
}
