import { ClientOnly } from '@/components/layout/ClientOnly';
import Feed from '../../frontend/components/Feed';

export default function Home() {
  return (
    <ClientOnly>
      <Feed />
    </ClientOnly>
  );
}
