import { useEffect, useState } from 'react';
import { env } from '../../infrastructure/config/env';

const CLOSES_AT = Date.parse('2026-11-29T00:00:00-05:00');

export function useRegistrationDeadline() {
  const [deadline, setDeadline] = useState('checking');

  useEffect(() => {
    const controller = new AbortController();
    let timer;

    function schedule(closesAt, clockOffset = 0) {
      clearTimeout(timer);
      const remaining = closesAt - (Date.now() + clockOffset);
      setDeadline(remaining <= 0 ? 'closed' : 'open');
      if (remaining > 0) {
        timer = setTimeout(() => schedule(closesAt, clockOffset), Math.min(remaining, 2_147_483_647));
      }
    }

    async function synchronize() {
      if (!env.appsScriptUrl) {
        schedule(CLOSES_AT);
        return;
      }

      try {
        const url = new URL(env.appsScriptUrl);
        url.searchParams.set('action', 'registration_status');
        const response = await fetch(url, {
          cache: 'no-store',
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(4000)]),
        });
        const status = await response.json();
        if (response.ok && status.success && Number.isFinite(status.serverTime) && Number.isFinite(status.closesAt)) {
          if (!controller.signal.aborted) schedule(status.closesAt, status.serverTime - Date.now());
          return;
        }
      } catch {
        // Keep the published deadline available if Apps Script cannot be reached.
      }
      if (!controller.signal.aborted) schedule(CLOSES_AT);
    }

    synchronize();
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, []);

  return deadline;
}
