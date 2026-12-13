import { createRoot } from 'react-dom/client';
import '@xyflow/react/dist/style.css';
import { OwnerExample } from './owner';
import { RecordedInvestigationExample } from './demo';
createRoot(document.getElementById('root')!).render(new URLSearchParams(location.search).has('owner') ? <OwnerExample /> : <RecordedInvestigationExample />);
