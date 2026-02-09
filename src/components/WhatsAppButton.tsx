import { MessageSquare } from 'lucide-react';

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919876543210"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform flex items-center justify-center"
      title="Contact us on WhatsApp"
    >
      <MessageSquare className="h-6 w-6" />
    </a>
  );
}
