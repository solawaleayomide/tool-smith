import { Input } from "@/components/ui/Input";

type PasswordOutputProps = {
  password: string;
};

export default function PasswordOutput({ password }: PasswordOutputProps) {
  return <Input value={password} readOnly className="flex-1 font-mono" />;
}
