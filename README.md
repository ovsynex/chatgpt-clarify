# ChatGPT Clarify — follow-up questions in a side panel

**Ask a follow-up question about a specific part of a ChatGPT answer without losing your place.** ChatGPT Clarify is a free Chrome extension that adds a small side chat to [chatgpt.com](https://chatgpt.com/). Select a passage, click **Clarify**, and keep reading while ChatGPT responds beside the conversation.

This is an independent open-source project. It is not made by or affiliated with OpenAI.

## What it does

- Ask questions about a selected passage in a resizable side panel.
- Keep your reading position in the main conversation while the response is generated.
- Reopen a clarification by clicking its highlighted quote.
- See formatted text, code blocks and tables in the panel. Wide tables scroll independently.
- Use supported interactive controls in responses, including in reopened clarifications.
- Keep your saved panel width and clarification links on your computer.

**How it works:** Clarify sends the quote and question as a message in your current ChatGPT conversation. The extension hides that question and answer from the main view and shows them in the side panel. They are **still part of the original conversation and its context**. If the extension is disabled or removed, those messages can appear in the main chat again.

## Frequently asked questions

### How can I ask a follow-up question about part of a ChatGPT answer without losing my place?

Select the text in a ChatGPT answer, click **Clarify**, and ask your question in the side panel. The extension is designed to keep the main conversation at your reading position while ChatGPT responds.

### Is this a separate chat or an independent branch?

No. The follow-up question and answer are sent to the same ChatGPT conversation and are hidden from the main view by the extension. They remain in the conversation history and context. This is a side-panel view, not ChatGPT's native **Branch in new chat** feature.

### Does it need an API key or another ChatGPT subscription?

No separate API key or additional subscription is required by the extension. It uses your signed-in ChatGPT session and whatever models and usage limits your account already has.

### Can I reopen a follow-up question later?

Yes, on the same browser profile: select the highlighted quote to reopen its clarification. The links and cached answers are stored locally, so they do not automatically appear on another device or browser profile.

## Installation — no coding required

The extension is not currently in the Chrome Web Store. You can install it manually in Google Chrome. No terminal, programming tools, separate API key or new account are needed.

1. Open the [latest release](https://github.com/ovsynex/chatgpt-clarify/releases/latest).
2. Under **Assets**, click **`chatgpt-clarify.zip`** to download it. If you do not see the assets, click **Assets** to expand the list.
3. Find the downloaded ZIP file, usually in your **Downloads** folder, and unzip it:
   - **Windows:** right-click the ZIP file, choose **Extract All**, then **Extract**.
   - **Mac:** double-click the ZIP file. A folder named `chatgpt-clarify` will appear.
4. Open Google Chrome. Type **`chrome://extensions`** in the address bar and press **Enter**.
5. Turn on **Developer mode** in the top-right corner.
6. Click **Load unpacked**.
7. Select the extracted **`chatgpt-clarify` folder** — the folder that contains `manifest.json` — and confirm. Do not select the ZIP file itself.
8. Open [ChatGPT](https://chatgpt.com/) and sign in. If ChatGPT was already open, reload that page.

Keep the extracted folder on your computer: Chrome loads the extension from it. Moving or deleting the folder can stop the extension from working.

### Using it

1. Open an existing ChatGPT conversation and select a few words in an answer.
2. Click **Clarify** next to the selection.
3. Type your question in the panel on the right and click **Send**.
4. Drag the panel's left edge to resize it. Close it with **×**; click the highlighted quote to reopen it. The arrow in the header goes back to the quote when the original message is loaded.

### Updating

Download the new release and unzip it. Replace the contents of your existing extension folder with the new files, keeping the folder in the same location. Then open `chrome://extensions`, click the **reload** icon on the ChatGPT Clarify card, and reload your ChatGPT tab.

### Troubleshooting

- **No Clarify button?** Reload the ChatGPT tab, open a saved conversation, and select text in an assistant answer. Check that the extension is enabled in `chrome://extensions`.
- **Cannot send?** Wait for any current response to finish. If there is a draft in ChatGPT's main message box, send it or save it elsewhere first.
- **Cannot reopen a quote?** Scroll until the original message is loaded. ChatGPT may unload parts of long conversations while you scroll.
- **An interactive control does not respond?** Wait for the original answer to load. Reopening an older clarification can take time; some embedded apps and controls are not supported.
- **After an update, something stopped working?** Reload both the extension and the ChatGPT page. ChatGPT's website changes over time; an extension update may be needed. Please report reproducible problems in [Issues](https://github.com/ovsynex/chatgpt-clarify/issues).

## Privacy and limitations

- Uses your existing ChatGPT session and the models and limits available to your account. It does not require an OpenAI API key or a separate server.
- The extension has access to content on `chatgpt.com` and uses Chrome's `storage` permission to store quotes, clarification links, panel width, and local copies of answers. These are stored on your device, are not synced by the extension, and can be removed with the extension's data. Removing the extension may permanently remove its local links and cached answers; ChatGPT messages remain in your account.
- The extension does not include analytics or send data to a third-party service. Your questions and quotes are sent to ChatGPT as part of your conversation, just like ordinary messages.
- This project relies on ChatGPT's changing page structure and may stop working after site updates. It is not a separate conversation or an independent branch.
- Answer formatting is mirrored from ChatGPT. Supported buttons, tabs, checkboxes and radio controls forward clicks to the original response. If an old response has been unloaded, the extension can load the same conversation in a hidden background frame to find it without scrolling your main chat. This uses your existing ChatGPT session and may increase memory use. If the original cannot be loaded, the saved answer remains readable but its controls may be unavailable. Embedded apps and iframe controls are not guaranteed to work. Older answers saved only as plain text may lack formatting until the original loads.
- The interface is in English. ChatGPT's English and Russian interfaces have been accounted for in the current page controls; other interface languages have not been verified.

## For developers

This is an unpacked Manifest V3 extension with no build step or runtime dependencies. Load the repository folder in Chrome as described above. To check syntax and run the scroll-guard test (requires Node.js):

```sh
node --check src/content.js
node --check src/scroll-guard.js
node --check src/interactive.js
node --check src/live-source.js
node --test tests/*.test.cjs
```

## License

[MIT](LICENSE)
