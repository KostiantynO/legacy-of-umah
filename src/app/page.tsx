// src\app\page.tsx
import { Container } from '@/components/Container';
import { PreviewList } from '@/components/PreviewList/PreviewList';

import type { ReactNode } from 'react';

const DecorDragons = () => (
  <div className="mx-auto mb-5 h-16 max-w-sm bg-[url(/breaker-dragons.webp)] bg-contain bg-center bg-no-repeat"></div>
);

const MainContentBG = ({ children }: { children: ReactNode }) => (
  <div className="mx-auto w-full  max-w-[645px] grow bg-[url(/content-main.webp)] bg-contain bg-center bg-repeat-y px-4 pb-32 pt-12">
    {children}
  </div>
);

const TwoPillarsBG = ({ children }: { children: ReactNode }) => (
  <div className="mx-8 flex-grow bg-[url('/two-pillars.webp')] bg-contain px-8">
    {children}
  </div>
);

const Topic = ({ children }: { children: ReactNode }) => (
  <div className="@container mx-auto w-full max-w-[645px]">
    <img
      className="relative"
      src="/topic-area-top.webp"
      alt="decor-box-top"
      aria-hidden
    />

    <div className="relative h-full w-full">
      <img
        className="absolute inset-0 h-full w-full"
        src="/topic-area-middle.webp"
        alt="decor-box-middle"
        aria-hidden
      />

      <h1 className="wrap-break-word relative pb-3 text-center text-[clamp(0.875rem,5cqi,2.25rem)] sm:pb-6">
        {children}
      </h1>
    </div>

    <img
      className="relative"
      src="/topic-area-bottom.webp"
      alt="decor-box-bottom"
      aria-hidden
    />
  </div>
);

const HomePage = () => {
  return (
    <TwoPillarsBG>
      <Container className=" ">
        <Topic>
          Legacy of Umah: <br /> Potєto 🥔 Chronicles
        </Topic>

        <MainContentBG>
          <DecorDragons />
          <PreviewList />
        </MainContentBG>
      </Container>
    </TwoPillarsBG>
  );
};

export default HomePage;
