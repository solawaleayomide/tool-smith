"use client";

import { useState } from "react";
import { useToast } from "@/components/Layout";
import { copyText } from "@/lib/utils";
import {
  generatePassword,
  getPasswordStrength,
  type PasswordOptions,
} from "@/lib/passwordGeneratorUtils";

const initialOptions: PasswordOptions = {
  length: 16,
  uppercase: true,
  lowercase: true,
  numbers: true,
  symbols: true,
};

export function usePasswordGenerator() {
  const [options, setOptions] = useState<PasswordOptions>(initialOptions);
  const [password, setPassword] = useState(() => generatePassword(initialOptions));
  const [error, setError] = useState<string | null>(null);
  const { showToast } = useToast();

  const strength = getPasswordStrength(options);

  function updateLength(length: number) {
    setOptions((current) => ({ ...current, length }));
  }

  function updateOption(
    key: "uppercase" | "lowercase" | "numbers" | "symbols",
    value: boolean,
  ) {
    setOptions((current) => ({ ...current, [key]: value }));
  }

  function handleGenerate() {
    try {
      const nextPassword = generatePassword(options);
      setPassword(nextPassword);
      setError(null);
      showToast("Password generated");
    } catch (issue) {
      const message =
        issue instanceof Error ? issue.message : "Unable to generate password.";
      setError(message);
      showToast("Generation failed");
    }
  }

  async function handleCopy() {
    if (!password) {
      return;
    }

    await copyText(password);
    showToast("Copied password");
  }

  return {
    options,
    password,
    error,
    strength,
    updateLength,
    updateOption,
    handleGenerate,
    handleCopy,
  };
}
