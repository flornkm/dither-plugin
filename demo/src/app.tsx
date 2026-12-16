import { useState } from "react";
import { ThemeToggle } from "./components/theme-toggle";
import { useTheme } from "./utils/theme";
import { CodeField } from "@flornkm/ui/components/code-field";
import { cn } from "@flornkm/ui/lib/utils";

const INSTALL_COMMANDS = [
  { label: "npm", command: "npm i dither-plugin" },
  { label: "pnpm", command: "pnpm add dither-plugin" },
  { label: "yarn", command: "yarn add dither-plugin" },
  { label: "bun", command: "bun add dither-plugin" },
];

function App() {
  const { theme, setTheme } = useTheme();
  const [pm, setPm] = useState(0);

  return (
    <main className="min-h-screen px-4 pt-4 pb-8 md:py-20">
      <div className="w-full max-w-3xl flex space-y-8 flex-col items-start mx-auto">
        <div className="w-full flex items-start justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-base font-medium leading-tight">Dither Plugin</h1>
            <p className="text-sm mb-1.5 leading-tight text-neutral-400">
              A CSS-only Tailwind plugin that adds dither effects to your elements.
            </p>
          </div>
          <ThemeToggle theme={theme} onChange={setTheme} />
        </div>

        {/* Example */}
        <div className="w-full">
          <h2 className="font-medium mb-4 leading-tight">Example</h2>
          <div className="relative size-72 overflow-hidden">
            <div className="dark:invert">
              <div className="w-full dither">
                <img
                  src="/images/cat.webp"
                  alt="Cat"
                  className="w-full h-full object-cover object-top dark:invert"
                />
              </div>
            </div>
            <img
              src="/images/cat.webp"
              alt="Cat"
              className="w-full h-full absolute inset-0 object-cover object-top mask mask-r-to-65% mask-r-from-0%"
            />
          </div>
        </div>

        {/* Install */}
        <div className="w-full space-y-3">
          <h2 className="font-medium leading-tight">Install</h2>
          <div className="flex items-center gap-3">
            {INSTALL_COMMANDS.map((p, i) => (
              <button
                key={p.label}
                onClick={() => setPm(i)}
                className={cn(
                  "text-sm cursor-pointer font-medium transition-colors",
                  pm === i
                    ? "text-neutral-900 dark:text-white"
                    : "text-neutral-400 hover:text-neutral-500",
                )}
              >
                {p.label}
              </button>
            ))}
          </div>
          <CodeField code={INSTALL_COMMANDS[pm].command} prefix="$" />
        </div>

        {/* Usage */}
        <div className="w-full space-y-6">
          <h2 className="font-medium leading-tight">Usage</h2>
          <div>
            <h3 className="text-sm mb-1.5 leading-tight text-neutral-400">Tailwind stylesheet</h3>
            <CodeField code="@import 'dither-plugin';" />
          </div>
          <div>
            <h3 className="text-sm mb-1.5 leading-tight text-neutral-400">Element classes</h3>
            <CodeField code={`<div className='dither-sm'>\n  <img src='...' />\n</div>`} />
          </div>
        </div>

        <p className="text-sm text-neutral-400 pt-4">
          Created by{" "}
          <a
            href="https://x.com/flornkm"
            target="_blank"
            className="text-neutral-500 dark:text-neutral-200 hover:text-neutral-900 dark:hover:text-white transition-colors"
          >
            Florian Kiem
          </a>
        </p>
      </div>
    </main>
  );
}

export default App;
