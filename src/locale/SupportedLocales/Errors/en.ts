export const enErrors = {
  Actions: {
    Retry: "Try again",
    Home: "Home",
    Back: "Go back",
    Report: "Report a mistake",
  },
  Details: "Technical details",
  Screens: {
    NotFound: {
      Title: "Not Found",
      Description: "The manuscript or record you are looking for does not exist in our library.",
    },
    RateLimit: {
      Title: "Whoa, slow down!",
      Description: "You are making requests too quickly. Please wait a moment before trying again.",
    },
    ServerError: {
      Title: "Internal Server Error",
      Description:
        "Something went wrong on our end. Our scribes have been notified and are working on a fix.",
    },
    Unknown: {
      Title: "An Unknown Error Occurred",
      Description:
        "An unexpected anomaly disrupted your request. Please try refreshing the page or navigating back.",
    },
    BadRequest: {
      Title: "Invalid request",
      Description: "This request doesn’t look right. Check the address and try again.",
    },
    Forbidden: {
      Title: "Access restricted",
      Description:
        "This resource exists, but you don’t have permission to view it. If you think this is a mistake, contact us at {email}.",
    },
    Maintenance: {
      Title: "Down for maintenance",
      Description:
        "We’re updating the library and will be back shortly. Your saved preferences won’t be affected.",
      Status: "Back shortly",
    },
    Timeout: {
      Title: "This is taking too long",
      Description:
        "Our server didn’t respond in time. Very large requests, such as roots with thousands of occurrences, can occasionally time out.",
    },
    Offline: {
      Title: "You’re offline",
      Description:
        "We couldn’t reach Scriptium. Please check your internet connection; the page will reload when you’re back online.",
    },
    Crash: {
      Title: "Something broke",
      Description: "Something went wrong while loading this page. Trying again usually fixes it.",
    },
    ContentDisabled: {
      Title: "This content has been disabled",
      Description: "We have taken this content offline, and it is no longer available on Scriptium.",
      Status: "Permanently unavailable",
    },
    ContentTemporarilyDisabled: {
      Title: "Temporarily unavailable",
      Description:
        "We have paused this content while we fix a problem with it. It will be back as soon as the fix is in place.",
      Status: "Coming back soon",
    },
    ContentUnderReview: {
      Title: "Under review for accuracy",
      Description:
        "We have withdrawn this content while we check that it is accurate and faithful to its source. We would rather show nothing than show something wrong.",
      Status: "Review in progress",
    },
    ContentLicensing: {
      Title: "Unavailable for licensing reasons",
      Description:
        "We can’t display this content because we don’t currently have the rights to publish it.",
      Status: "Awaiting permission",
    },
  },
  Section: {
    Title: "Couldn’t load this section",
    Description:
      "The rest of the page loaded, but this part didn’t. You can keep reading or try again.",
  },
  Notices: {
    Disabled: {
      Title: "Disabled",
      Description: "This content has been removed from Scriptium.",
    },
    TemporarilyDisabled: {
      Title: "Temporarily unavailable",
      Description:
        "We have paused this content while we fix a problem with it. It will be back soon.",
    },
    UnderReview: {
      Title: "Under review",
      Description: "This content is hidden while we verify its accuracy against the source.",
    },
    Unverified: {
      Title: "Not yet verified",
      Description:
        "This content hasn’t been checked against its source yet, so it may contain mistakes. Read it with care.",
      Badge: "Unverified",
    },
    Licensing: {
      Title: "Unavailable for licensing reasons",
      Description: "We don’t currently have the rights to publish this content.",
    },
  },
  Toasts: {
    Network: {
      Title: "Couldn’t reach the server",
      Description: "Check your connection and try again.",
    },
    RateLimit: {
      Title: "Slow down a little",
      Description: "You’re sending requests too quickly. Please wait a few seconds.",
    },
    Failed: {
      Title: "Something went wrong",
      Description: "The request failed. Please try again.",
    },
  },
};
