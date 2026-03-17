import {
  Badge,
  BadgeDot,
  BadgeLabel,
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  CodeBlock,
  CodeBlockBody,
  CodeBlockDots,
  CodeBlockFileName,
  CodeBlockHeader,
  DiffLine,
  DiffLineContent,
  DiffLinePrefix,
  Switch,
  SwitchField,
  SwitchLabel,
  SwitchThumb,
} from "@/components/ui";

const buttonVariantOptions = [
  "default",
  "secondary",
  "outline",
  "ghost",
] as const;
const buttonSizeOptions = ["sm", "default", "lg"] as const;
const buttonRoundOptions = ["none", "md", "full"] as const;

const codeSample = [
  "function calculateTotal(items) {",
  "  var total = 0;",
  "  for (var i = 0; i < items.length; i++) {",
  "    total = total + items[i].price;",
  "  }",
  "  return total;",
  "}",
].join("\n");

export default async function ComponentsPage() {
  return (
    <main className="min-h-screen bg-canvas px-6 py-12 text-text-primary md:px-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-14">
        <header className="flex flex-col gap-3">
          <span className="font-mono text-xs font-medium uppercase tracking-[0.24em] text-accent-green">
            UI Preview
          </span>
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-semibold tracking-tight text-text-primary">
              Component library
            </h1>
            <p className="max-w-2xl text-sm leading-6 text-text-muted">
              Galeria para validar os componentes pequenos e reaproveitaveis.
            </p>
          </div>
        </header>

        <section className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h2 className="font-mono text-sm font-semibold text-text-primary">
              Buttons
            </h2>
            <p className="text-sm text-text-muted">
              Acoes primarias, secundarias e discretas.
            </p>
          </div>

          <div className="flex flex-col gap-6 border border-border-subtle bg-surface p-8">
            <div className="flex flex-col gap-4">
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-text-muted">
                Variants
              </h3>
              <div className="flex flex-wrap gap-4">
                {buttonVariantOptions.map((variant) => (
                  <Button key={variant} variant={variant}>
                    $ roast_my_code
                  </Button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-text-muted">
                Sizes
              </h3>
              <div className="flex flex-wrap items-center gap-4">
                {buttonSizeOptions.map((size) => (
                  <Button key={size} size={size}>
                    $ roast_my_code
                  </Button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-text-muted">
                Rounded
              </h3>
              <div className="flex flex-wrap gap-4">
                {buttonRoundOptions.map((rounded) => (
                  <Button key={rounded} rounded={rounded}>
                    $ roast_my_code
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <h2 className="font-mono text-sm font-semibold text-text-primary">
                Switch
              </h2>
              <p className="text-sm text-text-muted">
                Comportamento acessivel usando Base UI.
              </p>
            </div>
            <div className="flex flex-col gap-4 border border-border-subtle bg-surface p-8">
              <SwitchField>
                <Switch aria-label="roast mode enabled" defaultChecked>
                  <SwitchThumb />
                </Switch>
                <SwitchLabel tone="success">roast mode</SwitchLabel>
              </SwitchField>
              <SwitchField>
                <Switch aria-label="roast mode disabled">
                  <SwitchThumb />
                </Switch>
                <SwitchLabel>roast mode</SwitchLabel>
              </SwitchField>
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <h2 className="font-mono text-sm font-semibold text-text-primary">
                Badge
              </h2>
              <p className="text-sm text-text-muted">
                Status curtos e labels pequenos.
              </p>
            </div>
            <div className="flex flex-wrap gap-6 border border-border-subtle bg-surface p-8">
              <Badge variant="critical">
                <BadgeDot variant="critical" />
                <BadgeLabel>critical</BadgeLabel>
              </Badge>
              <Badge variant="warning">
                <BadgeDot variant="warning" />
                <BadgeLabel>warning</BadgeLabel>
              </Badge>
              <Badge variant="good">
                <BadgeDot variant="good" />
                <BadgeLabel>good</BadgeLabel>
              </Badge>
              <Badge variant="critical">
                <BadgeDot variant="critical" />
                <BadgeLabel>needs_serious_help</BadgeLabel>
              </Badge>
            </div>
          </div>
        </section>

        <section className="grid gap-10 lg:grid-cols-[minmax(0,480px)_minmax(0,1fr)]">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <h2 className="font-mono text-sm font-semibold text-text-primary">
                Card
              </h2>
              <p className="text-sm text-text-muted">
                Base simples para resultados.
              </p>
            </div>

            <Card className="max-w-[480px]">
              <CardHeader>
                <Badge variant="critical">
                  <BadgeDot variant="critical" />
                  <BadgeLabel>critical</BadgeLabel>
                </Badge>
              </CardHeader>
              <CardTitle>using var instead of const/let</CardTitle>
              <CardDescription>
                The var keyword is function-scoped rather than block-scoped,
                which can lead to unexpected behavior and bugs.
              </CardDescription>
            </Card>
          </div>

          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <h2 className="font-mono text-sm font-semibold text-text-primary">
                DiffLine
              </h2>
              <p className="text-sm text-text-muted">
                Linhas de diff para comparacoes pequenas.
              </p>
            </div>
            <div className="flex flex-col border border-border-subtle bg-surface py-2">
              <DiffLine variant="removed">
                <DiffLinePrefix variant="removed" />
                <DiffLineContent>var total = 0;</DiffLineContent>
              </DiffLine>
              <DiffLine variant="added">
                <DiffLinePrefix variant="added" />
                <DiffLineContent>const total = 0;</DiffLineContent>
              </DiffLine>
              <DiffLine variant="context">
                <DiffLinePrefix variant="context" />
                <DiffLineContent>
                  for (let i = 0; i &lt; items.length; i++) &#123;
                </DiffLineContent>
              </DiffLine>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h2 className="font-mono text-sm font-semibold text-text-primary">
              CodeBlock
            </h2>
            <p className="text-sm text-text-muted">
              Renderizado no servidor com Shiki e tema Vesper.
            </p>
          </div>

          <CodeBlock size="compact">
            <CodeBlockHeader>
              <CodeBlockDots />
              <div className="min-w-0 flex-1" />
              <CodeBlockFileName>calculate.js</CodeBlockFileName>
            </CodeBlockHeader>
            <CodeBlockBody code={codeSample} lang="javascript" />
          </CodeBlock>
        </section>
      </div>
    </main>
  );
}
