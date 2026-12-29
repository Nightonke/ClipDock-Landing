import type { TutorialCopy } from "../../types";
export const copy: Record<string, TutorialCopy> = {
  "copy-link-auto-download-iphone": {
    "title": "How to download videos as you copy links on iPhone",
    "description": "Set up automatic downloads from copied links in ClipDock on iPhone. Check the floating window, paste permission and task status.",
    "intro": "To queue videos from different accounts as you browse, keep ClipDock’s Picture in Picture window open and use Copy link on each post. Try one link first and check Manager before copying the next.",
    "overview": {
      "title": "When to use clipboard detection",
      "sections": [
        {
          "title": "Several posts from different accounts",
          "text": "Leave the floating window open while you copy links. Only copy links you have permission to download. Turn off Detect in Background when you finish."
        },
        {
          "title": "Several posts from one creator",
          "text": "If Batch appears under Extract, paste the creator’s profile link there and tap Load list to choose several posts at once.",
          "link": {
            "href": "/articles/batch-download-tiktok-profile-iphone/",
            "label": "Choose Instagram or TikTok posts"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "Nothing appears in Manager",
        "text": "If you denied access, open ClipDock in iOS Settings and check Paste from Other Apps. To test a single link, touch and hold the input field in Extract and choose Paste from the system menu."
      }
    ],
    "faq": [
      {
        "question": "Can I lock the phone or quit ClipDock?",
        "answer": "Keep the phone unlocked and the floating window visible while copying links. Reopen ClipDock if you closed it."
      },
      {
        "question": "How do I stop automatic downloads?",
        "answer": "Turn off Auto-download Links. You can still paste a link and tap Extract when you want to save one file."
      }
    ],
    "steps": [
      {
        "title": "Enable the three switches",
        "text": "Open Extract. Choose Video if you see tabs, then expand Clipboard Settings if the switches are hidden. Turn on Fill from Clipboard, Auto-download Links and Detect in Background. Allow pasting if iOS asks."
      },
      {
        "title": "Leave the floating window open",
        "text": "Switch to the app with your video. Look for “Copy a link to download” in ClipDock’s Picture in Picture window. If it disappears, reopen ClipDock before trying again."
      },
      {
        "title": "Copy one link",
        "text": "Tap Copy link in the post’s share menu. Wait for the floating window to show that a download has started before copying another link."
      },
      {
        "title": "Check the first download in Manager",
        "text": "Open Active to see the queue or Done to play the file. If the task appears under Failed, open it to read the error."
      }
    ],
    "exampleNote": "The recording shows copied links being detected and download tasks being created in the background. Notifications do not confirm that every file finished downloading or was saved to Photos.",
    "example": {
      "kind": "clipboard",
      "shot": "clipboard-demo",
      "title": "Watch one link go into the queue",
      "note": "After Copy link, look for the download notification. Near the end of the recording, Manager shows the new tasks. To confirm that a download finished, open the file in Done."
    }
  },
  "copy-tiktok-links-background": {
    "title": "How to download TikTok videos while you browse and copy links",
    "description": "Choose videos in TikTok and let ClipDock create background tasks from copied links. Learn how to confirm receipt and check completion or failures.",
    "intro": "When saving a few videos from different creators, copying individual links fits the selection process better than loading a whole profile. First get ClipDock’s automatic download feature ready, then return to TikTok.",
    "tips": [
      {
        "title": "When should I use profile batch downloading?",
        "text": "Use a profile link when you want several posts from the same creator. Keep copying individual links when you want a few selected videos from different creators."
      }
    ],
    "faq": [
      {
        "question": "Why is this separate from the regular TikTok download guide?",
        "answer": "The regular guide pastes links manually in ClipDock. This workflow uses copied links to create download tasks while you browse TikTok."
      },
      {
        "question": "What should I do with a system permission prompt?",
        "answer": "Follow the prompt to allow the access needed for clipboard detection or notifications. If you dismiss it, return to ClipDock and check whether the feature is ready before copying more links."
      }
    ],
    "steps": [
      {
        "title": "Enable auto-download and background detection",
        "text": "Open Extract → Video in ClipDock. Enable Fill from Clipboard, Auto-download Links, and Detect in Background. Allow notifications if you want download updates."
      },
      {
        "title": "Return to TikTok and check the floating window",
        "text": "Browse TikTok with ClipDock’s picture-in-picture window open. When it says Copy a link to download, you can begin choosing videos."
      },
      {
        "title": "Open Share and copy the link",
        "text": "On a video you want, tap Share and choose Copy link, then keep browsing. There is no need to switch back to ClipDock. If the floating window blocks the picture, slide it to the screen edge without closing picture-in-picture."
      },
      {
        "title": "Keep browsing and check your downloads",
        "text": "Copy a link and check that ClipDock receives it before copying more. Keep Picture in Picture active while browsing. When you finish, open Manager to check completed and failed tasks, and save files to Photos if needed."
      }
    ],
    "exampleNote": "The recording shows copied links being detected and download tasks being created in the background. Notifications do not confirm that every file finished downloading or was saved to Photos."
  }
};
