"use client";

import PasswordActions from "@/components/tools/password-generator/PasswordActions";
import PasswordInput from "@/components/tools/password-generator/PasswordInput";
import PasswordOutput from "@/components/tools/password-generator/PasswordOutput";
import { usePasswordGenerator } from "@/components/tools/password-generator/usePasswordGenerator";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Icon } from "@/lib/utils";

export default function PasswordGenerator() {
  const {
    options,
    password,
    error,
    strength,
    updateLength,
    updateOption,
    handleGenerate,
    handleCopy,
  } = usePasswordGenerator();

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader
          title="Password Generator"
          description="Generate compact, configurable passwords with text-only strength feedback."
          icon={<Icon name="lock" className="h-4 w-4" />}
          action={<span className="font-mono text-xs text-zinc-500">{strength}</span>}
        />
        <CardBody className="space-y-4">
          <div className="flex flex-col gap-2 lg:flex-row">
            <PasswordOutput password={password} />
            <PasswordActions
              onGenerate={handleGenerate}
              onCopy={handleCopy}
              disableCopy={!password}
            />
          </div>

          <PasswordInput
            options={options}
            strength={strength}
            onLengthChange={updateLength}
            onOptionChange={updateOption}
          />

          {error ? (
            <div className="rounded border border-zinc-800 bg-zinc-950 px-3 py-2 font-mono text-xs text-zinc-400">
              Error: {error}
            </div>
          ) : null}
        </CardBody>
      </Card>
    </div>
  );
}
