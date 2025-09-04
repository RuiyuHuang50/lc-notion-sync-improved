// lc_to_notion/content.js

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "fetchLeetCodeData") {
    const url = window.location.href;
    const titleMatch = url.match(/leetcode.com\/problems\/(.*?)\//);

    let title = "";
    let problemNumber = ""; // Will remain empty if not found

    if (titleMatch) {
      // Attempt to keep original title scraping logic
      const rawTitleSlug = titleMatch[1];
      title = rawTitleSlug.replace(/-/g, " "); // Basic title from URL slug
    }

    // Attempt to find the more detailed title and problem number
    const titleElement = document.querySelector(
      `a[href*="/problems/${titleMatch ? titleMatch[1] : ""}"]`
    );
    if (titleElement) {
      const titleText = titleElement.innerText;
      const splitTitle = titleText.split(". ");
      if (splitTitle.length === 2) {
        problemNumber = splitTitle[0]; // This might be where it fails
        title = splitTitle[1]; // This will be the full problem name
      } else {
        // If split fails, use the text from titleElement as title, if better than slug
        title = titleText || title;
      }
    }

    const contentElement = document.querySelector(".elfjS"); // Replace with current selector if known
    const difficultyElement = document.querySelector(
      'div[class*="text-difficulty-"]'
    ); // Replace with current selector if known
    const topicsContainer = document.querySelector(
      ".mt-2.flex.flex-wrap.gap-1.pl-7"
    ); // Replace with current selector if known
    const topicsElements = topicsContainer
      ? topicsContainer.querySelectorAll("a")
      : [];
    const codeContainer = document.querySelector(".view-lines"); // Replace with current selector if known

    const content = contentElement ? parseContent(contentElement) : [];
    const difficulty = difficultyElement ? difficultyElement.innerText : "";
    const topics = Array.from(topicsElements)
      .map((el) => el.innerText)
      .join(", ");
    const code = codeContainer
      ? Array.from(codeContainer.querySelectorAll(".view-line"))
          .map((line) => line.innerText)
          .join("\n")
      : "";

    // Log current findings
    console.log("URL:", url);
    console.log("Attempted Title:", title);
    console.log("Attempted Problem Number:", problemNumber);
    console.log("Attempted Difficulty:", difficulty);
    console.log("Attempted Topics:", topics);
    console.log("Attempted Code (length):", code.length);
    console.log("Attempted Content Blocks (count):", content.length);

    // Log if critical data is missing, but still proceed to send what we have
    if (
      !(
        title &&
        content.length > 0 &&
        difficulty &&
        topics &&
        code &&
        url &&
        problemNumber
      )
    ) {
      console.warn(
        "Potentially incomplete data scraped. Proceeding to save what was found."
      );
      if (!titleElement && !titleMatch)
        console.error("Title element and URL match for title not found.");
      if (!title)
        console.error("Title not found (will use default or be blank).");
      if (!content.length && contentElement)
        console.warn(
          "Content element found, but parsing resulted in empty content."
        );
      if (!content.length && !contentElement)
        console.error("Content element not found.");
      if (!difficulty && difficultyElement)
        console.warn(
          "Difficulty element found, but no text. Or selector is outdated."
        );
      if (!difficulty && !difficultyElement)
        console.error("Difficulty element not found.");
      if (!topics && topicsContainer)
        console.warn(
          "Topics container found, but no topic links. Or selector is outdated."
        );
      if (!topics && !topicsContainer)
        console.error("Topics container not found.");
      if (!code && codeContainer)
        console.warn(
          "Code container found, but no code lines. Or selector is outdated."
        );
      if (!code && !codeContainer) console.error("Code container not found.");
      if (!problemNumber && titleElement)
        console.warn("Title element found, but problem number parsing failed."); // Your specific issue
      if (!problemNumber && !titleElement)
        console.error("Title element (for problem number) not found.");
    }

    // Always attempt to send if we have a URL (critical identifier)
    if (url) {
      chrome.runtime.sendMessage(
        {
          action: "saveToNotion",
          data: {
            title:
              title ||
              `LeetCode Problem (${new Date().toISOString().slice(0, 10)})`, // Default if title is missing
            contentBlocks: content, // Already defaults to [] if not found by parseContent
            difficulty: difficulty, // Send as is (empty string if not found)
            topics: topics, // Send as is (empty string if not
            url: url,
            problemNumber: problemNumber, // Send as is (empty string if not found)
            code: code, // Send as is (empty string if not found)
          },
        },
        (response) => {
          if (chrome.runtime.lastError) {
            console.error(
              "Error sending message to background script:",
              chrome.runtime.lastError.message
            );
          } else if (response) {
            if (response.success) {
              console.log(
                "Data (possibly partial) successfully saved to Notion:",
                response.data
              );
            } else {
              console.error(
                "Failed to save partial data to Notion:",
                response.error
              );
            }
          } else {
            console.error(
              "No response received from background script for partial data save."
            );
          }
        }
      );
    } else {
      console.error(
        "Critical error: URL not found. Cannot send data to Notion."
      );
    }
  }
  return true; // Important for asynchronous sendResponse
});

function parseContent(contentElement) {
  // ... (your existing parseContent function - no changes needed here for this specific issue)
  // Ensure it gracefully handles cases where childNodes might be unexpected.
  // It already seems to produce an empty array if parsing fails, which is good.
  const contentBlocks = [];

  function processNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      return {
        type: "text",
        text: { content: node.textContent },
        annotations: {},
      };
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const tag = node.tagName.toLowerCase();
      const isCode = node.tagName === "CODE";
      const isBold = node.tagName === "B" || node.tagName === "STRONG";
      const isItalic = node.tagName === "EM" || node.tagName === "I";
      const isUnderline = node.tagName === "U";

      let annotations = {};
      if (isCode) {
        annotations.code = true;
      }
      if (isBold) {
        annotations.bold = true;
      }
      if (isItalic) {
        annotations.italic = true;
      }
      if (isUnderline) {
        annotations.underline = true;
      }

      if (tag === "img") {
        const src = node.getAttribute("src");
        return {
          type: "image",
          image: { type: "external", external: { url: src } },
        };
      }

      const children = Array.from(node.childNodes).map(processNode);
      return children.map((child) => ({
        ...child,
        annotations: { ...child.annotations, ...annotations },
      }));
    }
    return [];
  }

  function flattenNodes(nodes) {
    return nodes.reduce(
      (acc, node) =>
        acc.concat(Array.isArray(node) ? flattenNodes(node) : node),
      []
    );
  }

  Array.from(contentElement.childNodes).forEach((node) => {
    if (node.tagName === "UL" || node.tagName === "OL") {
      const listType =
        node.tagName === "UL" ? "bulleted_list_item" : "numbered_list_item";
      Array.from(node.children).forEach((li) => {
        const richTextNodes = flattenNodes(
          Array.from(li.childNodes).map(processNode)
        );
        if (richTextNodes.length > 0) {
          contentBlocks.push({
            object: "block",
            type: listType,
            [listType]: {
              rich_text: richTextNodes.filter(
                (rt) => rt.text && rt.text.content
              ),
            },
          });
        }
      });
    } else {
      const richTextNodes = flattenNodes(
        Array.from(node.childNodes).map(processNode)
      );
      if (richTextNodes.length > 0) {
        contentBlocks.push({
          type: "paragraph",
          paragraph: {
            rich_text: richTextNodes.filter(
              (rt) => rt.text && rt.text.content.trim() !== ""
            ),
          },
        });
      }
    }
  });
  return contentBlocks;
}
