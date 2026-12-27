# UMAAL Assistant (Standalone Chatbot)

Yeh **UMAAL Technologies** (Est. 2026) ka standalone rule-based chatbot interface hai, jise aap main website (`index.html`, `about.html`, `products.html`) mein embed karne se pehle alag se test kar sakte hain.

## Supported Questions & Replies

| Topic | Trigger Keywords (Case-Insensitive) | Bot Ka Jawab / Action |
| :--- | :--- | :--- |
| **Greetings** | `hello`, `hi`, `hey`, `greetings` | Welcome message + `Products`, `Prices`, `Warranty`, aur `Billing` ke suggestions. |
| **Smartwatches** | `watch`, `apex` | **Apex Chrono Pro** (PKR 8,499), **Pulse Fit S1** (PKR 5,499), aur **Titan Rugged X** (PKR 7,299) ki detail + `./products.html` link. |
| **Wireless Earbuds** | `earbud`, `pods`, `anc` | **SonicPods ANC** (PKR 4,299) aur **AirBuds Lite** (PKR 2,999) + `./products.html` link. |
| **Headphones & Speakers** | `headphone`, `speaker`, `audio` | **StudioMax Over-Ear** (PKR 6,499), **WavePro 700** (PKR 7,899), aur **BoomCore 20W** (PKR 4,999). |
| **Products Catalog** | `product`, `catalog` | 5 main categories ki summary + `./products.html` link. |
| **Prices** | `price`, `rate` | Starting price **PKR 2,199** (VoltCharge 35W) se **PKR 8,499** (Apex Chrono Pro) tak. |
| **Warranty** | `warranty` | Sab UMAAL gadgets par **1-Year Brand Warranty** ka info. |
| **Grocery & Shop Billing** | `bill`, `grocery`, `invoice`, `billing`, `shop` | Live billing web app ka link: `https://bills-web-ft-umaal-technology-12uqbgp2q.vercel.app/`. |
| **Contact & Support** | `whatsapp`, `contact`, `email`, `support`, `help` | WhatsApp (`https://wa.me/923126211236`) aur email (`umarirfan01autotech@gmail.com`). |
| **Website Link** | `website`, `site`, `web`, `link`, `url` | Main website link: `https://umaaltech.vercel.app`. |
| **Fallback Reply** | Koi aur unmatched text | User ko `Products`, `Prices`, `Warranty`, ya `Billing` try karne ka message. |

## Controls & Flow

- **`#chatForm` Submit:** User ka message add karta hai, input clear karta hai, aur `250ms` baad bot reply dikhata hai.
- **`window.askBot(text)`:** Quick-reply buttons se direct query bhejta hai.
- **`#clearChatBtn`:** `#chatMessages` ko reset karke naya test start karta hai.

## Connected Links

- **Website:** [umaaltech.vercel.app](https://umaaltech.vercel.app)
- **Billing Web:** [bills-web-ft-umaal-technology-12uqbgp2q.vercel.app](https://bills-web-ft-umaal-technology-12uqbgp2q.vercel.app/)
- **WhatsApp:** [wa.me/923126211236](https://wa.me/923126211236)
- **Email:** `umarirfan01autotech@gmail.com`

## Code Cleanup Tips

- `query.toLowerCase()` pehle hi text lowercase kar deta hai, isliye `"HI"`, `"BILL"` jaise uppercase duplicates hata sakte hain.
- Plurals (`watches`, `earbuds`, `prices`) aur baad mein API integration ke waqt `innerHTML` ki jagah safe rendering ka khayal rakhna.
