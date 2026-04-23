export type PasswordOptions = {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
};

const passwordSets = {
  uppercase: "ABCDEFGHJKLMNPQRSTUVWXYZ",
  lowercase: "abcdefghijkmnopqrstuvwxyz",
  numbers: "23456789",
  symbols: "!@#$%^&*()-_=+[]{}:;,.?",
} as const;

function randomIndex(max: number) {
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);
  return array[0] % max;
}

export function generatePassword(options: PasswordOptions) {
  const enabled = Object.entries(passwordSets).filter(
    ([key]) => options[key as keyof typeof passwordSets],
  );

  if (!enabled.length) {
    throw new Error("Enable at least one character set.");
  }

  const combined = enabled.map(([, chars]) => chars).join("");
  const chars = enabled.map(([, chars]) => chars[randomIndex(chars.length)]);

  while (chars.length < options.length) {
    chars.push(combined[randomIndex(combined.length)]);
  }

  for (let index = chars.length - 1; index > 0; index -= 1) {
    const swap = randomIndex(index + 1);
    [chars[index], chars[swap]] = [chars[swap], chars[index]];
  }

  return chars.join("");
}

export function getPasswordStrength(options: PasswordOptions) {
  let score = 0;
  if (options.length >= 12) score += 1;
  if (options.length >= 18) score += 1;
  if (options.uppercase) score += 1;
  if (options.lowercase) score += 1;
  if (options.numbers) score += 1;
  if (options.symbols) score += 1;

  if (score <= 2) return "Weak";
  if (score <= 4) return "Medium";
  return "Strong";
}
