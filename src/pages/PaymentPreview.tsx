import { BuyAccessCodeDialog } from "@/components/BuyAccessCodeDialog";

export default function PaymentPreview() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <BuyAccessCodeDialog open onOpenChange={() => {}} />
    </div>
  );
}
