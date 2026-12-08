import { PropsWithChildren, ReactNode } from 'react';

interface FormulaProps extends PropsWithChildren {
  caption?: string;
}

// 본문 수식 블록. 지수·첨자는 <sup>, <sub>로 쓴다.
export const Formula = ({ caption, children }: FormulaProps) => {
  return (
    <div className='my-6 overflow-x-auto rounded-md bg-secondary px-5 py-4 text-center'>
      <div className='whitespace-nowrap font-serif text-xl italic tracking-wide text-secondary-foreground'>
        {children}
      </div>
      {caption && <span className='mt-2 block text-sm text-gray-500 dark:text-gray-400'>{caption}</span>}
    </div>
  );
};

interface FracProps {
  top: ReactNode;
  bottom: ReactNode;
}

// 분수. 본문 문장과 <Formula> 안 어디서나 쓴다.
export const Frac = ({ top, bottom }: FracProps) => {
  return (
    <span className='mx-1 inline-flex flex-col items-center text-center align-middle leading-snug'>
      <span className='px-1'>{top}</span>
      <span className='border-t border-current px-1'>{bottom}</span>
    </span>
  );
};
