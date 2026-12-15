const fontUrl = chrome.runtime.getURL("NotoColorEmoji.ttf");

function applyEmojiFont() {
  if (document.getElementById("google-emoji-18-style")) return;

  const style = document.createElement("style");
  style.id = "google-emoji-18-style";
  style.textContent = `
    @font-face {
      font-family: 'GoogleEmoji18';
      src: url('${fontUrl}') format('truetype');
      unicode-range: U+1F000-1FAFF, U+2600-27BF, U+2300-23FF, U+2190-21FF, U+2B00-2BFF, U+2000-206F, U+20D0-20FF, U+FE00-FE0F, U+1F3FB-1F3FF, U+E0020-E007F, U+0023, U+002A, U+0030-0039, U+00A9, U+00AE, U+203C, U+2049, U+2122, U+2139, U+24C2, U+25AA-25AB, U+25B6, U+25C0, U+25FB-25FE, U+3030, U+303D, U+3297, U+3299;
    }

    @font-face {
      font-family: 'Segoe UI Emoji';
      src: url('${fontUrl}') format('truetype');
    }

    @font-face {
      font-family: 'Apple Color Emoji';
      src: url('${fontUrl}') format('truetype');
    }

    body, p, span, div, h1, h2, h3, h4, h5, h6, a, li, td, th, input, textarea, button {
      font-family: 'GoogleEmoji18', sans-serif !important;
    }
  `;

  (document.head || document.documentElement).appendChild(style);
}

applyEmojiFont();
document.addEventListener("DOMContentLoaded", applyEmojiFont);
