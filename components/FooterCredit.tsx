
function GithubMark({ size = 13 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className="relative shrink-0"
    >
      <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.05-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.74.08-.74 1.21.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.39 1.24-3.23-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.92 1.24 3.23 0 4.62-2.81 5.64-5.49 5.94.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.29 0 .32.22.7.83.58A12.01 12.01 0 0 0 24 12.5C24 5.87 18.63.5 12 .5z" />
    </svg>
  );
}

const AUTHORS: ReadonlyArray<{ handle: string; url: string }> = [
  { handle: "airajena", url: "https://github.com/airajena" },
  { handle: "priyam99", url: "https://github.com/priyam99" },
];





export default function FooterCredit() {
  return (
    <div className="relative inline-flex max-w-full items-center justify-center">
      {}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-[-18px] inset-y-[-6px] rounded-full bg-bg-deep/70 blur-[10px]"
      />

      <div className="relative flex flex-wrap items-center justify-center gap-x-[6px] gap-y-[4px] text-[13.5px] font-semibold leading-none text-ink-soft">
        <span className="text-ink-mute">Built by</span>

        {AUTHORS.map((author, i) => (
          <span key={author.url} className="inline-flex items-center gap-[6px]">
            <a
              href={author.url}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-[5px] rounded-[7px] px-[6px] py-[3px] text-ink-dim transition hover:bg-white/8 hover:text-ink"
            >
              <GithubMark size={13} />@{author.handle}
            </a>
            {i < AUTHORS.length - 1 && (
              <span className="text-ink-mute">&amp;</span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
