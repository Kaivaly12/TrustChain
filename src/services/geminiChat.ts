import { BlockchainProductRecord } from '../types';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  sources?: string[];
  timestamp: string;
}

export async function askTrustChainAssistant(
  userQuery: string,
  history: ChatMessage[],
  currentProduct?: BlockchainProductRecord | any | null
): Promise<string> {
  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userQuery,
        history,
        currentProduct,
      }),
    });

    if (res.ok) {
      const data = await res.json();
      if (data.text) {
        return data.text;
      }
    }
  } catch (err) {
    console.warn('Network error talking to server assistant:', err);
  }

  // Graceful client fallback
  const q = userQuery.toLowerCase();
  if (q.includes('help') || q.includes('how to use') || q.includes('stuck') || q.includes('start')) {
    return `To check a product: Go to the **Scan** tab and point your camera at the barcode on the box or wrapper. Or click on any sample item (like Oreo or Nutella) to see how it works instantly.`;
  }
  if (q.includes('genuine') || q.includes('authentic') || q.includes('fake') || q.includes('counterfeit') || q.includes('oreo') || q.includes('biscuit') || q.includes('cadbury')) {
    return `Trust Chain can only tell you whether the complete scanned code is in its demo registry (for example, the sample Oreo code **7622210884848**) and whether that record is recalled. A copied code also matches, so a match cannot prove the physical item is genuine. Check the packaging, buy from a trusted seller, or contact the brand.`;
  }
  if (q.includes('bulk') || q.includes('csv') || q.includes('upload') || q.includes('register')) {
    return `Brand owners can add demo records individually or upload a CSV file in the **Register** tab. Records stay in this tab's local demo registry and do not establish physical authenticity.`;
  }
  if (q.includes('nutrition') || q.includes('calorie') || q.includes('sugar') || q.includes('food')) {
    return `For food items in the sample catalog, scanning shows reference nutrition information where available: serving sizes, calories, protein, sugar, total fat, and allergens (such as wheat, milk, or soy). Check your package for current values.`;
  }

  return `Trust Chain is a demo that checks whether a scanned barcode is in its app registry. A match cannot prove a product is genuine. You can also view reference product details, nutrition, and safety marks where available. How can I help you?`;
}

// Keep backward compatibility alias
export const askTrustTagAssistant = askTrustChainAssistant;

