import {
  Badge,
  BadgeDot,
  BadgeLabel,
  Button,
  Card,
  CardDescription,
  CodeBlock,
  CodeBlockBody,
  CodeBlockDots,
  CodeBlockHeader,
  Switch,
  SwitchField,
  SwitchLabel,
  SwitchThumb,
} from "@/components/ui";

const codeSample = [
  "function calculateTotal(items) {",
  "  var total = 0;",
  "",
  "  for (var i = 0; i < items.length; i++) {",
  "    total = total + items[i].price;",
  "  }",
  "",
  "  if (total > 100) {",
  '    console.log("discount applied");',
  "  }",
  "",
  "  return total;",
  "}",
  "",
  "// TODO: rewrite for readability",
  "// TODO: use modern JavaScript standards",
].join("\n");

const leaderboardEntries = [
  {
    rank: "1",
    score: "1.2",
    language: "javascript",
    lines: [
      'eval(prompt("enter code"))',
      "document.write(response)",
      "// trust the user lol",
    ],
    rankTone: "warning" as const,
  },
  {
    rank: "2",
    score: "1.8",
    language: "typescript",
    lines: [
      "if (x == true) { return true; }",
      "else if (x == false) { return false; }",
      "else { return !false; }",
    ],
    rankTone: "muted" as const,
  },
  {
    rank: "3",
    score: "2.1",
    language: "sql",
    lines: ["SELECT * FROM users WHERE 1=1", "-- TODO: add authentication"],
    rankTone: "muted" as const,
  },
];

export default async function Home() {
  return (
    <main className="bg-canvas px-6 py-12 text-text-primary md:px-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-16">
        <section className="flex flex-col items-center gap-8 pt-10 text-center">
          <div className="flex max-w-3xl flex-col items-center gap-3">
            <h1 className="font-mono text-3xl font-bold tracking-tight text-text-primary md:text-5xl">
              <span className="mr-3 text-accent-green">$</span>
              paste your code. get roasted.
            </h1>
            <p className="font-mono text-sm text-text-muted md:text-base">
              {
                "// drop your code below and we'll rate it - brutally honest or full roast mode"
              }
            </p>
          </div>

          <div className="flex w-full max-w-[780px] flex-col gap-4">
            <CodeBlock>
              <CodeBlockHeader>
                <CodeBlockDots />
              </CodeBlockHeader>
              <CodeBlockBody code={codeSample} lang="javascript" />
            </CodeBlock>

            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-col gap-3 md:flex-row md:items-center">
                <SwitchField>
                  <Switch aria-label="roast mode" defaultChecked>
                    <SwitchThumb />
                  </Switch>
                  <SwitchLabel tone="success">roast mode</SwitchLabel>
                </SwitchField>

                <p className="text-left text-xs text-text-subtle md:text-sm">
                  {"// maximum sarcasm enabled"}
                </p>
              </div>

              <Button className="self-start md:self-auto">
                $ roast_my_code
              </Button>
            </div>

            <div className="flex items-center justify-center gap-4 text-xs text-text-subtle md:text-sm">
              <span>2,847 codes roasted</span>
              <span className="font-mono text-text-subtle">.</span>
              <span>avg score: 4.2/10</span>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-6 pb-12">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 font-mono text-sm font-bold uppercase tracking-[0.2em] text-text-primary">
                <span className="text-accent-green">{"//"}</span>
                <span>shame_leaderboard</span>
              </div>
              <p className="font-mono text-sm text-text-subtle">
                {"// the worst code on the internet, ranked by shame"}
              </p>
            </div>

            <Button rounded="none" size="sm" variant="outline">
              $ view_all &gt;&gt;
            </Button>
          </div>

          <Card className="gap-0 p-0">
            <div className="flex h-10 items-center bg-surface-muted px-5 font-mono text-xs text-text-subtle">
              <div className="w-[50px]">#</div>
              <div className="w-[70px]">score</div>
              <div className="flex-1">code</div>
              <div className="w-[100px]">lang</div>
            </div>

            {leaderboardEntries.map((entry, index) => (
              <div
                className="flex flex-col gap-4 border-t border-border-subtle px-5 py-4 md:flex-row md:items-start"
                key={entry.rank}
              >
                <div className="flex items-center gap-6 md:w-[120px] md:shrink-0 md:gap-5">
                  <span
                    className={
                      entry.rankTone === "warning"
                        ? "font-mono text-xs text-accent-amber"
                        : "font-mono text-xs text-text-muted"
                    }
                  >
                    {entry.rank}
                  </span>
                  <span className="font-mono text-xs font-bold text-accent-red">
                    {entry.score}
                  </span>
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  {entry.lines.map((line, lineIndex) => (
                    <p
                      className={
                        lineIndex === entry.lines.length - 1 && index !== 1
                          ? "font-mono text-xs text-text-secondary"
                          : "font-mono text-xs text-text-primary"
                      }
                      key={`${entry.rank}-${line}`}
                    >
                      {line}
                    </p>
                  ))}
                </div>

                <div className="md:w-[100px] md:shrink-0 md:text-right">
                  <Badge className="justify-end md:ml-auto" variant="muted">
                    <BadgeDot variant="muted" />
                    <BadgeLabel>{entry.language}</BadgeLabel>
                  </Badge>
                </div>
              </div>
            ))}
          </Card>

          <div className="flex justify-center pt-1">
            <Card className="items-center border-none bg-transparent p-0">
              <CardDescription className="font-mono text-xs text-text-subtle">
                showing top 3 of 2,847 - view full leaderboard &gt;&gt;
              </CardDescription>
            </Card>
          </div>
        </section>
      </div>
    </main>
  );
}
