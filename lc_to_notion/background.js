// please replace the NOTION_TOKEN, DATABASE_ID and PROXY_URL with your own values

// please replace the NOTION_TOKEN, DATABASE_ID and PROXY_URL with your own values
const NOTION_TOKEN = "YOUR_NOTION_TOKEN_HERE"; // Replace with your actual token
const DATABASE_ID = "YOUR_DATABASE_ID_HERE"; // Replace with your actual database ID
const PROXY_URL = "http://localhost:3000/notion"; // or your deployed proxy server URL

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "saveToNotion") {
    const {
      title,
      contentBlocks,
      difficulty,
      topics,
      url,
      problemNumber, // This is the problemNumber string from content.js
      code,
    } = request.data;
    console.log(
      "Received data (potentially partial) in background script:",
      request.data
    );

    createNotionPage(
      title,
      contentBlocks,
      difficulty,
      topics,
      url,
      problemNumber, // Pass the string directly
      code
    )
      .then((notionResponse) => {
        console.log("Notion response (partial data save):", notionResponse);
        sendResponse({ success: true, data: notionResponse });
      })
      .catch((error) => {
        console.error("Error saving (partial) data to Notion:", error);
        sendResponse({ success: false, error: error.message });
      });

    return true; // Keep message channel open for async response
  }
});

async function createNotionPage(
  title,
  contentBlocks,
  difficulty,
  topics,
  url,
  problemNumberStr, // Renamed to indicate it's the string before parsing
  code
) {
  const apiUrl = `${PROXY_URL}/v1/pages`; // Ensure PROXY_URL is correct
  const headers = {
    Authorization: `Bearer ${NOTION_TOKEN}`, // Ensure NOTION_TOKEN is correct
    "Content-Type": "application/json",
    "Notion-Version": "2022-06-28",
  };

  // Start with properties that are generally always present or have defaults
  const properties = {
    Name: { title: [{ text: { content: title } }] }, // title has a default from content.js
    Link: { url: url }, // url is checked for existence in content.js
  };

  // Handle Problem Number (optional)
  if (problemNumberStr && problemNumberStr.trim() !== "") {
    const parsedProblemNumber = parseInt(problemNumberStr, 10);
    if (!isNaN(parsedProblemNumber)) {
      properties.Problem = { number: parsedProblemNumber };
    } else {
      console.warn(
        `Problem number "${problemNumberStr}" is not a valid number. Skipping 'Problem' property.`
      );
    }
  } else {
    console.log("Problem number is empty. Skipping 'Problem' property.");
  }

  // Handle Difficulty (optional)
  if (difficulty && difficulty.trim() !== "") {
    properties.Difficulty = { select: { name: difficulty.trim() } };
  } else {
    console.log("Difficulty is empty. Skipping 'Difficulty' property.");
  }

  // Handle Topics (optional)
  if (topics && topics.trim() !== "") {
    const topicArray = topics
      .split(",")
      .map((topic) => ({ name: topic.trim() }))
      .filter((topicObj) => topicObj.name !== "");
    if (topicArray.length > 0) {
      properties.Topic = { multi_select: topicArray };
    } else {
      console.log(
        "Topics list resulted in an empty array after processing. Skipping 'Topic' property."
      );
    }
  } else {
    console.log("Topics string is empty. Skipping 'Topic' property.");
  }

  const databaseEntryBody = {
    parent: { database_id: DATABASE_ID }, // Ensure DATABASE_ID is correct
    properties: properties,
  };

  console.log(
    "Creating database entry with (potentially partial) data:",
    JSON.stringify(databaseEntryBody, null, 2)
  );

  const createResponse = await fetch(apiUrl, {
    method: "POST",
    headers: headers,
    body: JSON.stringify(databaseEntryBody),
  });

  if (!createResponse.ok) {
    const errorText = await createResponse.text();
    // Log the request body along with the error for better debugging
    throw new Error(
      `Failed to create database entry: ${createResponse.status} ${
        createResponse.statusText
      } - ${errorText}. Request Body: ${JSON.stringify(databaseEntryBody)}`
    );
  }

  const createData = await createResponse.json();
  const pageId = createData.id;

  // Pass contentBlocks and code (ensure they are at least empty array/string)
  return updateNotionPage(contentBlocks || [], code || "", pageId);
}

async function updateNotionPage(contentBlocks, code, pageId) {
  const apiUrl = `${PROXY_URL}/v1/blocks/${pageId}/children`;
  const headers = {
    Authorization: `Bearer ${NOTION_TOKEN}`,
    "Content-Type": "application/json",
    "Notion-Version": "2022-06-28",
  };

  const children = [];

  // Only add Problem section if contentBlocks exist
  if (contentBlocks && contentBlocks.length > 0) {
    children.push({
      object: "block",
      type: "heading_2",
      heading_2: {
        rich_text: [{ type: "text", text: { content: "Problem" } }],
      },
    });
    children.push(...contentBlocks);
  } else {
    console.log("No content blocks to add for 'Problem' section.");
  }

  // Standard sections - these will be created even if there's no specific user input for them yet
  children.push({
    object: "block",
    type: "heading_2",
    heading_2: { rich_text: [{ type: "text", text: { content: "Solution" } }] },
  });
  children.push({
    object: "block",
    type: "heading_2",
    heading_2: {
      rich_text: [
        { type: "text", text: { content: "Clarification & Difficulties" } },
      ],
    },
  });

  // Only add Code section if code exists
  if (code && code.trim() !== "") {
    children.push({
      object: "block",
      type: "heading_2",
      heading_2: { rich_text: [{ type: "text", text: { content: "Code" } }] },
    });
    children.push({
      object: "block",
      type: "code",
      code: {
        rich_text: [{ type: "text", text: { content: code } }],
        language: "python", // Assuming python, adjust if language can vary
      },
    });
  } else {
    console.log("No code to add for 'Code' section.");
    // You might still want the "Code" heading even if the code block is empty
    children.push({
      object: "block",
      type: "heading_2",
      heading_2: { rich_text: [{ type: "text", text: { content: "Code" } }] },
    });
  }

  // Only make the update call if there are children to add
  if (children.length === 0) {
    console.log("No children blocks to update for pageId:", pageId);
    return { message: "Page created, no content blocks to append." }; // Or return the createData from previous step
  }

  const updateBody = { children };

  console.log("Updating page content:", JSON.stringify(updateBody, null, 2));

  const response = await fetch(apiUrl, {
    method: "PATCH",
    headers: headers,
    body: JSON.stringify(updateBody),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `Failed to update page content: ${response.status} ${
        response.statusText
      } - ${errorText}. Request Body: ${JSON.stringify(updateBody)}`
    );
  }

  return response.json();
}
