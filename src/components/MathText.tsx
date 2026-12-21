import React from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

interface Segment {
  type: 'text' | 'inline' | 'display';
  content: string;
}

function splitMathSegments(input: string): Segment[] {
  const segments: Segment[] = [];
  let i = 0;
  const n = input.length;

  while (i < n) {
    if (input[i] === '$' && input[i + 1] === '$') {
      const end = input.indexOf('$$', i + 2);
      if (end !== -1) {
        segments.push({ type: 'display', content: input.slice(i + 2, end).trim() });
        i = end + 2;
        continue;
      }
    }
    if (input[i] === '$') {
      const end = input.indexOf('$', i + 1);
      if (end !== -1) {
        segments.push({ type: 'inline', content: input.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }
    // Collect plain text up to next $
    let nextDollar = input.indexOf('$', i);
    if (nextDollar === -1) nextDollar = n;
    if (nextDollar === i) {
      // Unclosed literal $
      segments.push({ type: 'text', content: '$' });
      i += 1;
    } else {
      segments.push({ type: 'text', content: input.slice(i, nextDollar) });
      i = nextDollar;
    }
  }
  return segments;
}

function renderLatexHtml(tex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(tex, {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: true,
    });
  } catch {
    return tex;
  }
}

export const MathText: React.FC<MathTextProps> = React.memo(({ text, className = '' }) => {
  const lines = text.split('\n');
  return (
    <span className={className}>
      {lines.map((line, lineIdx) => {
        const segments = splitMathSegments(line);
        return (
          <React.Fragment key={lineIdx}>
            {lineIdx > 0 && <br />}
            {segments.map((seg, idx) => {
              if (seg.type === 'text') {
                return <React.Fragment key={idx}>{seg.content}</React.Fragment>;
              }
              if (seg.type === 'display') {
                return (
                  <span
                    key={idx}
                    className="block my-2 overflow-x-auto"
                    dangerouslySetInnerHTML={{ __html: renderLatexHtml(seg.content, true) }}
                  />
                );
              }
              return (
                <span
                  key={idx}
                  className="inline-block align-baseline"
                  dangerouslySetInnerHTML={{ __html: renderLatexHtml(seg.content, false) }}
                />
              );
            })}
          </React.Fragment>
        );
      })}
    </span>
  );
});

MathText.displayName = 'MathText';
