// src\components\PreviewList\PreviewItem.tsx
import Link from 'next/link';

import type { PagePreview } from '@/models/page';

export const PreviewItem = ({ slug, title }: PagePreview) => {
  return (
    <li className="px-0">
      <Link href={`/lore/${slug}`}>
        <h2>§ {title}</h2>
      </Link>
    </li>
  );
};
