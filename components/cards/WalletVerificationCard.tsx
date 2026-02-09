"use client";

import { motion } from "framer-motion";
import { Shield } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface WalletVerificationCardProps {
  className?: string;
}

export function WalletVerificationCard({ className = "" }: WalletVerificationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`rounded-soft-lg bg-accent-soft p-5 border border-accent/10 ${className}`}
    >
      <div className="flex items-start gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-soft bg-accent/10 text-accent flex-shrink-0">
          <Shield className="h-4 w-4" />
        </div>
        <div>
          <p className="text-sm font-medium text-primary mb-0.5">
            Wallet verification
          </p>
          <p className="text-xs text-muted mb-3">Secure transactions</p>
          <Button variant="accent" size="sm">
            Enable
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
