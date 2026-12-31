// src\components\PreviewList\PreviewList.tsx
import { getPageList } from './lib/getPageList';
import { PreviewItem } from './PreviewItem';

const PreviewFallback = () => <p>No pages posted yet!</p>;

export const PreviewList = async () => {
  const previews = await getPageList();

  const firstFourPages = previews.slice(0, 5);

  const previewList = (
    <ul className="prose mx-auto grid grid-cols-1 gap-4 px-4 text-xs prose-h2:m-0 sm:text-base md:ps-12">
      {firstFourPages.map(page => (
        <PreviewItem key={page.slug} {...page} />
      ))}
    </ul>
  );

  return previews.length ? previewList : <PreviewFallback />;
};
