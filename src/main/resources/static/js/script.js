// const chatBody = document.querySelector(".chat-body");
// const messageInput = document.querySelector(".message-input");
// const sendMessageButton = document.querySelector("#send-message");
// const fileInput = document.querySelector("#file-input");
// const chatbotToggler = document.querySelector("#chatbot-toggler");
// const closeChatbot = document.querySelector("#close-chatbot");

// const API_KEY = "AIzaSyAdv7PWTCxk_gFFSf3mXZOIp_XZ4mztMqk";
// const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key=${API_KEY}`;

// const userData = {
//   message: null,
//   file: {
//     data: null,
//     mime_type: null,
//   },
// };

// const chatHistory = [];
// const initialInputHeight = messageInput.scrollHeight;

// // Create message element
// const createMessageElement = (content, ...classes) => {
//   const div = document.createElement("div");
//   div.classList.add("message", ...classes);
//   div.innerHTML = content;
//   return div;
// };

// // Generate bot response
// const generateBotResponse = async (incomingMessageDiv) => {
//   const messageElement = incomingMessageDiv.querySelector(".message-text");

//   const parts = [];
//   if (userData.message && userData.message.trim() !== "") {
//     parts.push({ text: userData.message });
//   }
//   if (userData.file.data) {
//     parts.push({ inline_data: userData.file });
//   }

//   if (parts.length === 0) {
//     messageElement.innerText = "⚠️ No valid content to send.";
//     incomingMessageDiv.classList.remove("thinking");
//     return;
//   }

//   chatHistory.push({ role: "user", parts });

//   const requestOptions = {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ contents: chatHistory }),
//   };

//   try {
//     const response = await fetch(API_URL, requestOptions);
//     const data = await response.json();
//     if (!response.ok) throw new Error(data.error.message);

//     const apiResponseText = data.candidates[0].content.parts[0].text
//       .replace(/\*\*(.*?)\*\*/g, "$1")
//       .trim();

//     messageElement.innerText = apiResponseText;

//     chatHistory.push({
//       role: "model",
//       parts: [{ text: apiResponseText }],
//     });
//   } catch (error) {
//     console.log(error);
//     messageElement.innerText = error.message;
//     messageElement.style.color = "#ff0000";
//   } finally {
//     incomingMessageDiv.classList.remove("thinking");
//     chatBody.scrollTo({ top: chatBody.scrollHeight, behavior: "smooth" });
//     userData.message = null;
//     userData.file = { data: null, mime_type: null };
//     const previewDiv = document.querySelector(".screenshot-preview");
//     if (previewDiv) previewDiv.remove();
//   }
// };

// // Outgoing message
// const handleOutgoingMessage = (e) => {
//   e.preventDefault();
//   userData.message = messageInput.value.trim();

//   if (!userData.message && !userData.file.data) return;

//   messageInput.value = "";
//   messageInput.dispatchEvent(new Event("input"));

//   const messageContent = `<div class="message-text"></div>
//                           ${
//                             userData.file.data
//                               ? `<img src="data:${userData.file.mime_type};base64,${userData.file.data}" class="attachment" />`
//                               : ""
//                           }`;

//   const outgoingMessageDiv = createMessageElement(
//     messageContent,
//     "user-message"
//   );
//   outgoingMessageDiv.querySelector(".message-text").textContent =
//     userData.message;
//   chatBody.appendChild(outgoingMessageDiv);
//   chatBody.scrollTo({ top: chatBody.scrollHeight, behavior: "smooth" });

//   setTimeout(() => {
//     const messageContent = `<svg class="bot-avatar"
//             xmlns="http://www.w3.org/2000/svg"
//             width="50" height="50" viewBox="0 0 1024 1024">
//           <path d="M738.3 287.6H285.7c-59 0-106.8..."></path>
//         </svg>
//         <div class="message-text">
//           <div class="thinking-indicator">
//             <div class="dot"></div><div class="dot"></div><div class="dot"></div>
//           </div>
//         </div>`;

//     const incomingMessageDiv = createMessageElement(
//       messageContent,
//       "bot-message",
//       "thinking"
//     );
//     chatBody.appendChild(incomingMessageDiv);
//     chatBody.scrollTo({ top: chatBody.scrollHeight, behavior: "smooth" });
//     generateBotResponse(incomingMessageDiv);
//   }, 600);
// };

// // Enter key
// messageInput.addEventListener("keydown", (e) => {
//   const userMessage = e.target.value.trim();
//   if (
//     e.key === "Enter" &&
//     (userMessage || userData.file.data) &&
//     !e.shiftKey &&
//     window.innerWidth > 768
//   ) {
//     handleOutgoingMessage(e);
//   }
// });

// // Auto resize
// messageInput.addEventListener("input", () => {
//   messageInput.style.height = `${initialInputHeight}px`;
//   messageInput.style.height = `${messageInput.scrollHeight}px`;
//   document.querySelector(".chat-form").style.borderRadius =
//     messageInput.scrollHeight > initialInputHeight ? "15px" : "32px";
// });

// // Attach file (preview only)
// fileInput.addEventListener("change", () => {
//   const file = fileInput.files[0];
//   if (!file) return;
//   attachScreenshot(file);
//   fileInput.value = "";
// });

// // Emoji picker
// const picker = new EmojiMart.Picker({
//   theme: "light",
//   skinTonePosition: "none",
//   preview: "none",
//   onEmojiSelect: (emoji) => {
//     const { selectionStart: start, selectionEnd: end } = messageInput;
//     messageInput.setRangeText(emoji.native, start, end, "end");
//     messageInput.focus();
//   },
//   onClickOutside: (e) => {
//     if (e.target.id === "emoji-picker") {
//       document.body.classList.toggle("show-emoji-picker");
//     } else {
//       document.body.classList.remove("show-emoji-picker");
//     }
//   },
// });

// document.querySelector(".chat-form").appendChild(picker);

// // Send button
// sendMessageButton.addEventListener("click", (e) => handleOutgoingMessage(e));
// document
//   .querySelector("#file-upload")
//   .addEventListener("click", () => fileInput.click());

// // Chatbot toggler
// chatbotToggler.addEventListener("click", () => {
//   document.body.classList.toggle("show-chatbot");
// });
// closeChatbot.addEventListener("click", () => {
//   document.body.classList.remove("show-chatbot");
// });

// // ======================
// // Helper: Attach Screenshot
// // ======================
// function attachScreenshot(file) {
//   if (!file.type.startsWith("image/")) {
//     alert("Please select an image file.");
//     return;
//   }

//   const reader = new FileReader();
//   reader.onload = (event) => {
//     const base64String = event.target.result.split(",")[1];

//     userData.file = {
//       data: base64String,
//       mime_type: file.type,
//     };

//     // Remove old preview if exists
//     const oldPreview = document.querySelector(".screenshot-preview");
//     if (oldPreview) oldPreview.remove();

//     // Add new preview
//     const preview = document.createElement("div");
//     preview.classList.add("screenshot-preview");
//     preview.innerHTML = `
//       <img src="${event.target.result}" class="attachment" />
//       <button class="remove-screenshot">×</button>
//     `;
//     document.querySelector(".chat-form").insertBefore(
//       preview,
//       document.querySelector(".chat-controls")
//     );

//     // Remove screenshot
//     preview
//       .querySelector(".remove-screenshot")
//       .addEventListener("click", () => {
//         userData.file = { data: null, mime_type: null };
//         preview.remove();
//       });
//   };

//   reader.readAsDataURL(file);
// }

// // ======================
// // Drag & Drop Screenshot
// // ======================
// ["dragenter", "dragover", "dragleave", "drop"].forEach((eventName) => {
//   chatBody.addEventListener(eventName, (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//   });
// });

// chatBody.addEventListener("dragover", () => {
//   chatBody.classList.add("drag-over");
// });

// chatBody.addEventListener("dragleave", () => {
//   chatBody.classList.remove("drag-over");
// });

// chatBody.addEventListener("drop", (e) => {
//   chatBody.classList.remove("drag-over");
//   const file = e.dataTransfer.files[0];
//   if (file) {
//     attachScreenshot(file);
//   }
// });


const chatBody = document.querySelector(".chat-body");
const messageInput = document.querySelector(".message-input");
const sendMessageButton = document.querySelector("#send-message");
const fileInput = document.querySelector("#file-input");
const chatbotToggler = document.querySelector("#chatbot-toggler");
const closeChatbot = document.querySelector("#close-chatbot");

// API setup
const API_KEY = "AIzaSyAdv7PWTCxk_gFFSf3mXZOIp_XZ4mztMqk"; // Replace with your key
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key=${API_KEY}`;

const userData = {
  message: null,
  file: {
    data: null,
    mime_type: null,
  },
};

const chatHistory = [];
const initialInputHeight = messageInput.scrollHeight;

// Create message element
const createMessageElement = (content, ...classes) => {
  const div = document.createElement("div");
  div.classList.add("message", ...classes);
  div.innerHTML = content;
  return div;
};

// Generate bot response
const generateBotResponse = async (incomingMessageDiv) => {
  const messageElement = incomingMessageDiv.querySelector(".message-text");

  const parts = [];
  if (userData.message && userData.message.trim() !== "") {
    parts.push({ text: userData.message });
  }
  if (userData.file.data) {
    parts.push({ inline_data: userData.file });
  }

  if (parts.length === 0) {
    messageElement.innerText = "⚠️ No valid content to send.";
    incomingMessageDiv.classList.remove("thinking");
    return;
  }

  chatHistory.push({ role: "user", parts });

  const requestOptions = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ contents: chatHistory }),
  };

  try {
    const response = await fetch(API_URL, requestOptions);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error.message);

    const apiResponseText = data.candidates[0].content.parts[0].text
      .replace(/\*\*(.*?)\*\*/g, "$1")
      .trim();

    messageElement.innerText = apiResponseText;

    chatHistory.push({
      role: "model",
      parts: [{ text: apiResponseText }],
    });
  } catch (error) {
    console.log(error);
    messageElement.innerText = error.message;
    messageElement.style.color = "#ff0000";
  } finally {
    incomingMessageDiv.classList.remove("thinking");
    chatBody.scrollTo({ top: chatBody.scrollHeight, behavior: "smooth" });
    userData.message = null;
    userData.file = { data: null, mime_type: null };
    const previewDiv = document.querySelector(".screenshot-preview");
    if (previewDiv) previewDiv.remove();
  }
};

// Outgoing message
const handleOutgoingMessage = (e) => {
  e.preventDefault();
  userData.message = messageInput.value.trim();

  if (!userData.message && !userData.file.data) return;

  messageInput.value = "";
  messageInput.dispatchEvent(new Event("input"));

  const messageContent = `<div class="message-text"></div>
                          ${
                            userData.file.data
                              ? `<img src="data:${userData.file.mime_type};base64,${userData.file.data}" class="attachment" />`
                              : ""
                          }`;

  const outgoingMessageDiv = createMessageElement(
    messageContent,
    "user-message"
  );
  outgoingMessageDiv.querySelector(".message-text").textContent =
    userData.message;
  chatBody.appendChild(outgoingMessageDiv);
  chatBody.scrollTo({ top: chatBody.scrollHeight, behavior: "smooth" });

  setTimeout(() => {
    const messageContent = `<svg class="bot-avatar"
            xmlns="http://www.w3.org/2000/svg"
            width="50" height="50" viewBox="0 0 1024 1024">
          <path d="M738.3 287.6H285.7c-59 0-106.8..."></path>
        </svg>
        <div class="message-text">
          <div class="thinking-indicator">
            <div class="dot"></div><div class="dot"></div><div class="dot"></div>
          </div>
        </div>`;

    const incomingMessageDiv = createMessageElement(
      messageContent,
      "bot-message",
      "thinking"
    );
    chatBody.appendChild(incomingMessageDiv);
    chatBody.scrollTo({ top: chatBody.scrollHeight, behavior: "smooth" });
    generateBotResponse(incomingMessageDiv);
  }, 600);
};

// Enter key
messageInput.addEventListener("keydown", (e) => {
  const userMessage = e.target.value.trim();
  if (
    e.key === "Enter" &&
    (userMessage || userData.file.data) &&
    !e.shiftKey &&
    window.innerWidth > 768
  ) {
    handleOutgoingMessage(e);
  }
});

// Auto resize
messageInput.addEventListener("input", () => {
  messageInput.style.height = `${initialInputHeight}px`;
  messageInput.style.height = `${messageInput.scrollHeight}px`;
  document.querySelector(".chat-form").style.borderRadius =
    messageInput.scrollHeight > initialInputHeight ? "15px" : "32px";
});

// Attach file (preview only)
fileInput.addEventListener("change", () => {
  const file = fileInput.files[0];
  if (!file) return;
  attachScreenshot(file);
  fileInput.value = "";
});

// Emoji picker
const picker = new EmojiMart.Picker({
  theme: "light",
  skinTonePosition: "none",
  preview: "none",
  onEmojiSelect: (emoji) => {
    const { selectionStart: start, selectionEnd: end } = messageInput;
    messageInput.setRangeText(emoji.native, start, end, "end");
    messageInput.focus();
  },
  onClickOutside: (e) => {
    if (e.target.id === "emoji-picker") {
      document.body.classList.toggle("show-emoji-picker");
    } else {
      document.body.classList.remove("show-emoji-picker");
    }
  },
});

document.querySelector(".chat-form").appendChild(picker);

// Send button
sendMessageButton.addEventListener("click", (e) => handleOutgoingMessage(e));
document
  .querySelector("#file-upload")
  .addEventListener("click", () => fileInput.click());

// Chatbot toggler
chatbotToggler.addEventListener("click", () => {
  document.body.classList.toggle("show-chatbot");
});
closeChatbot.addEventListener("click", () => {
  document.body.classList.remove("show-chatbot");
});

// ======================
// Helper: Attach Screenshot
// ======================
function attachScreenshot(file) {
  if (!file.type.startsWith("image/")) {
    alert("Please select an image file.");
    return;
  }

  const reader = new FileReader();
  reader.onload = (event) => {
    const base64String = event.target.result.split(",")[1];

    userData.file = {
      data: base64String,
      mime_type: file.type,
    };

    // Remove old preview if exists
    const oldPreview = document.querySelector(".screenshot-preview");
    if (oldPreview) oldPreview.remove();

    // Add new preview
    const preview = document.createElement("div");
    preview.classList.add("screenshot-preview");
    preview.innerHTML = `
      <img src="${event.target.result}" class="attachment" />
      <button class="remove-screenshot">×</button>
    `;
    document.querySelector(".chat-form").insertBefore(
      preview,
      document.querySelector(".chat-controls")
    );

    // Remove screenshot
    preview
      .querySelector(".remove-screenshot")
      .addEventListener("click", () => {
        userData.file = { data: null, mime_type: null };
        preview.remove();
      });
  };

  reader.readAsDataURL(file);
}

// ======================
// Drag & Drop Screenshot
// ======================
["dragenter", "dragover", "dragleave", "drop"].forEach((eventName) => {
  chatBody.addEventListener(eventName, (e) => {
    e.preventDefault();
    e.stopPropagation();
  });
});

chatBody.addEventListener("dragover", () => {
  chatBody.classList.add("drag-over");
});

chatBody.addEventListener("dragleave", () => {
  chatBody.classList.remove("drag-over");
});

chatBody.addEventListener("drop", (e) => {
  chatBody.classList.remove("drag-over");
  const file = e.dataTransfer.files[0];
  if (file) {
    attachScreenshot(file);
  }
});
