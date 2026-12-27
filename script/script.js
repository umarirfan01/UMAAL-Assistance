    const messagesEl = document.getElementById("chatMessages");
    const formEl = document.getElementById("chatForm");
    const inputEl = document.getElementById("chatInput");
    const clearBtn = document.getElementById("clearChatBtn");

    function appendMsg(html, sender) {
      const div = document.createElement("div");
      div.className = `msg ${sender}-msg`;
      div.innerHTML = html;
      messagesEl.appendChild(div);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function replyFor(query) {
      const q = query.toLowerCase();
      if (q.includes("hello") || q.includes("hi") || q.includes("hey") || q.includes("greetings") || q.includes("HI") || q.includes("HELLO") || q.includes("HEY")) {
        return "Hello! UMAAL Assistant mein aapka welcome. <strong>Products</strong>, <strong>Prices</strong>, <strong>Warranty</strong>, ya <strong>Billing</strong> ke liye poochhein.";
      }
      if (q.includes("watch") || q.includes("apex")) {
        return "Smartwatches: <strong>Apex Chrono Pro (PKR 8,499)</strong>, <strong>Pulse Fit S1 (PKR 5,499)</strong>, aur <strong>Titan Rugged X (PKR 7,299)</strong>. <a href='./products.html'>Products</a>";
      }
      if (q.includes("earbud") || q.includes("pods") || q.includes("anc")) {
        return "Earbuds: <strong>SonicPods ANC (PKR 4,299)</strong> aur <strong>AirBuds Lite (PKR 2,999)</strong>. <a href='./products.html'>Products</a>";
      }
      if (q.includes("headphone") || q.includes("speaker") || q.includes("audio")) {
        return "Audio: <strong>StudioMax Over-Ear (PKR 6,499)</strong>, <strong>WavePro 700 (PKR 7,899)</strong>, aur <strong>BoomCore 20W (PKR 4,999)</strong>.";
      }
      if (q.includes("product") || q.includes("catalog")) {
        return "5 categories: Smartwatches, Wireless Earbuds, Bluetooth Headphones, Bluetooth Speakers, aur Mobile Accessories. <a href='./products.html'>Open Catalog</a>";
      }
      if (q.includes("price") || q.includes("rate")) {
        return "Prices start from <strong>PKR 2,199</strong> (VoltCharge 35W) up to <strong>PKR 8,499</strong> (Apex Chrono Pro).";
      }
      if (q.includes("warranty")) {
        return "All UMAAL gadgets include a <strong>1-Year Brand Warranty</strong>.";
      }
      if (q.includes("bill") ||q.includes("Bill") || q.includes("BILL") || q.includes("grocery") || q.includes("invoice") || q.includes("billing") || q.includes("shop") || q.includes("Shop") || q.includes("SHOP") || q.includes("Grocery") || q.includes("GROCERY") || q.includes("Invoice") || q.includes("INVOICE") || q.includes("Billing") || q.includes("BILLING")) {
        return "Shop &amp; grocery billing tool ke liye <a href='https://bills-web-ft-umaal-technology-12uqbgp2q.vercel.app/' target='_blank'>Billing Web</a> kholein.";
      }
      if (q.includes("whatsapp") || q.includes("contact") || q.includes("email") || q.includes("support") || q.includes("HELP") || q.includes("Help") || q.includes("help") || q.includes("Support") || q.includes("SUPPORT") || q.includes("CONTACT") || q.includes("Contact") || q.includes("Email") || q.includes("EMAIL")) {
        return "Direct contact: <a href='https://wa.me/923126211236' target='_blank'>WhatsApp</a> ya <strong>umarirfan01autotech@gmail.com</strong>.";
      }
      if (q.includes("website") || q.includes("WEBSITE") || q.includes("Website") || q.includes("site") || q.includes("SITE") || q.includes("Site") || q.includes("web") || q.includes("WEB") || q.includes("Web") || q.includes("link") || q.includes("LINK") || q.includes("Link") || q.includes("url") || q.includes("URL") || q.includes("Url")) {
        return "Humari website: <a href='https://umaaltech.vercel.app' target='_blank'>UMAAL TECHNOLOGY</a> par products aur services ke liye visit karein.";
      }
      return "Test reply: Is query ke liye koi exact match nahi mila. <strong>Products</strong>, <strong>Prices</strong>, <strong>Warranty</strong>, ya <strong>Billing</strong> try karein.";
    }

    function askBot(text) {
      appendMsg(text, "user");
      setTimeout(() => appendMsg(replyFor(text), "bot"), 250);
    }

    window.askBot = askBot;

    formEl.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = inputEl.value.trim();
      if (!text) return;
      inputEl.value = "";
      askBot(text);
    });

    clearBtn.addEventListener("click", () => {
      messagesEl.innerHTML = `<div class="msg bot-msg">Chat cleared. Naya test shuru karein!</div>`;
    });
  