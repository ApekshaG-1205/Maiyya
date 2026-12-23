import policyData from '../policy-data.json';

type PolicyKey = keyof typeof policyData;
type Run = { text: string; bold: boolean; italic: boolean };
type Block = { type: 'p'; style: string; numId: string | null; numFmt: string; runs: Run[] } | { type: 'table'; rows: string[][] };

const policyMeta: Record<PolicyKey, { title: string; path: string }> = {
  privacy: { title: 'Privacy Policy', path: '/privacy-policy' },
  terms: { title: 'Terms of Use', path: '/terms-of-use' },
  cookies: { title: 'Cookie Policy', path: '/cookie-policy' },
};

function linkedText(text: string) {
  const terms = [
    { label: 'Privacy Policy', path: '/privacy-policy' },
    { label: 'Cookie Policy', path: '/cookie-policy' },
    { label: 'Terms of Use', path: '/terms-of-use' },
  ];
  const pattern = new RegExp(`(${terms.map((item) => item.label.replace(/[.*+?^${}()|[\\]\\]/g, '\\$&')).join('|')})`, 'gi');
  return text.split(pattern).map((part, index) => {
    const match = terms.find((item) => item.label.toLowerCase() === part.toLowerCase());
    return match ? <a key={index} href={match.path} className="text-[#3666EE] underline decoration-[#3666EE]/30 underline-offset-2 hover:text-[#F4587F]">{part}</a> : part;
  });
}

function renderRuns(runs: Run[]) {
  return runs.map((run, index) => {
    const content = linkedText(run.text);
    if (run.bold && run.italic) return <strong key={index}><em>{content}</em></strong>;
    if (run.bold) return <strong key={index}>{content}</strong>;
    if (run.italic) return <em key={index}>{content}</em>;
    return <span key={index}>{content}</span>;
  });
}

function isHeading(block: Extract<Block, { type: 'p' }>) {
  return block.style.toLowerCase().startsWith('heading') || (block.runs.length === 1 && block.runs[0].bold && block.runs[0].text.length < 110);
}

export function PolicyPage({ policy }: { policy: PolicyKey }) {
  const blocks = policyData[policy] as Block[];
  const meta = policyMeta[policy];

  return (
    <main className="policy-page page-container py-12 sm:py-16 lg:py-20">
      <article className="w-full text-[#2E2240]">
        {blocks.map((block, index) => {
          if (block.type === 'table') {
            return (
              <div className="policy-table-scroll my-6 overflow-x-auto" key={index}>
                <table className="w-full min-w-[620px] border-collapse text-left text-[14px] leading-6">
                  <tbody>
                    {block.rows.map((row, rowIndex) => (
                      <tr key={rowIndex} className={rowIndex === 0 ? 'bg-[#F5F4FD] font-semibold' : 'even:bg-[#FAFAFC]'}>
                        {row.map((cell, cellIndex) => <td key={cellIndex} className="border border-[#E8E5EF] px-3 py-2.5 align-top">{linkedText(cell)}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          }

          if (block.numId) {
            const previousBlock = blocks[index - 1];
            if (previousBlock?.type === 'p' && previousBlock.numId === block.numId) return null;
            let end = index;
            while (end + 1 < blocks.length) {
              const nextBlock = blocks[end + 1];
              if (nextBlock.type !== 'p' || nextBlock.numId !== block.numId) break;
              end += 1;
            }
            const List = block.numFmt === 'bullet' ? 'ul' : 'ol';
            return <List key={index} className="policy-prose-list my-3 list-outside space-y-2 pl-7 text-[15.5px] leading-[1.75] text-[#555060]" style={{ listStyleType: block.numFmt === 'bullet' ? 'disc' : 'decimal' }}>
              {blocks.slice(index, end + 1).map((item, itemIndex) => item.type === 'p' ? <li key={itemIndex}>{renderRuns(item.runs)}</li> : null)}
            </List>;
          }

          const text = block.runs.map((run) => run.text).join('');
          const title = index === 0;
          const heading = isHeading(block);
          const list = block.style.toLowerCase() === 'list paragraph';
          const paragraphClass = `text-[15.5px] sm:text-[16px] leading-[1.75] text-[#555060] ${title ? 'mb-2 font-serif text-[36px] leading-tight text-[#2E2240] sm:text-[42px]' : heading ? 'mb-2 mt-7 font-semibold text-[18px] leading-snug text-[#2E2240]' : list ? 'policy-prose-list relative mb-2 pl-6 before:absolute before:left-2 before:top-[0.72em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-[#F4587F]' : 'policy-prose-text mb-4'}`;

          if (title) return <h1 className={paragraphClass} key={index}>{renderRuns(block.runs)}</h1>;
          if (heading) return <h2 className={paragraphClass} key={index}>{renderRuns(block.runs)}</h2>;
          return <p className={paragraphClass} key={index} data-source-text={text}>{renderRuns(block.runs)}</p>;
        })}
      </article>
    </main>
  );
}

export function getPolicyForPath(path: string): PolicyKey | null {
  const entry = Object.entries(policyMeta).find(([, value]) => value.path === path);
  return (entry?.[0] as PolicyKey | undefined) ?? null;
}
