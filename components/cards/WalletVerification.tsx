import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { ShieldCheck } from 'lucide-react';

export function WalletVerification() {
  return (
    <Card className="h-full bg-accent-muted border border-accent/20 flex items-center justify-between p-4">
      <div className="flex items-center gap-2.5">
        <div className="h-8 w-8 rounded-soft bg-accent-soft flex items-center justify-center text-accent">
          <ShieldCheck className="h-4 w-4" />
        </div>
        <div>
          <h4 className="text-sm font-medium text-primary">Verify Wallet</h4>
          <p className="text-xs text-muted">Enable 2FA</p>
        </div>
      </div>
      <Button size="sm" variant="accent" className="rounded-soft text-xs">
        Enable
      </Button>
    </Card>
  );
}
