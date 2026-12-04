'use client';

import { useEffect } from 'react';

export function Motion() {
  useEffect(() => {
    let mounted = true;

    import('../animations').then(({ startSnapaMotion }) => {
      if (mounted) startSnapaMotion();
    });

    return () => {
      mounted = false;
    };
  }, []);

  return null;
}
