import { useState, useEffect } from 'react';

export function useSubmitCooldown(cooldownSeconds: number = 3) {
  const [cooldown, setCooldown] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (cooldown > 0) {
      const timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [cooldown]);

  const startCooldown = () => {
    setCooldown(cooldownSeconds);
  };

  const setSubmitting = (value: boolean) => {
    setIsSubmitting(value);
  };

  const isDisabled = isSubmitting || cooldown > 0;

  const getButtonText = (defaultText: string, submittingText: string) => {
    if (isSubmitting) return submittingText;
    if (cooldown > 0) return `Chờ ${cooldown}s...`;
    return defaultText;
  };

  return {
    cooldown,
    isSubmitting,
    isDisabled,
    startCooldown,
    setSubmitting,
    getButtonText,
  };
}
