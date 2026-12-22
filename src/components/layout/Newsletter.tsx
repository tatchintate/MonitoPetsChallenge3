import { useState, type FormEvent } from "react";
import Button from "../ui/Button";
import Input from "../ui/Input";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Bandeau newsletter (fond bleu foncé) avec validation et confirmation. */
export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string>();
  const [subscribed, setSubscribed] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(undefined);
    setSubscribed(true);
  };

  return (
    <div className="grid items-center gap-6 rounded-2xl bg-primary p-6 md:p-8 lg:grid-cols-[2fr_3fr] lg:gap-10">
      <h2 className="text-h5 font-bold text-neutral-00 md:text-h4 lg:max-w-[24rem]">Register Now So You Don’t Miss Our Programs</h2>

      {subscribed ? (
        <p role="status" className="rounded-xl bg-neutral-00 p-5 text-body-lg font-bold text-primary">
          Thanks! You're on the list — we'll keep you posted on our next programs.
        </p>
      ) : (
        <form noValidate onSubmit={onSubmit} className="flex flex-col gap-3 rounded-xl bg-neutral-00 p-3 sm:flex-row sm:items-start">
          <Input
            type="email"
            name="email"
            label="Email"
            hideLabel
            autoComplete="email"
            placeholder="Enter your Email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            error={error}
            containerClassName="flex-1"
            className="h-12"
          />
          <Button type="submit" className="rounded-lg">
            Subscribe Now
          </Button>
        </form>
      )}
    </div>
  );
}
