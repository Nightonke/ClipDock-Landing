import type { TutorialCopy } from "../../types";
export const copy: Record<string, TutorialCopy> = {
  "copy-link-auto-download-iphone": {
    "title": "Download videos by copying links on iPhone, without switching apps",
    "description": "Save videos on iPhone simply by tapping Copy link inside TikTok, Instagram, X, or YouTube. Keep ClipDock’s Picture in Picture window active so downloads queue automatically.",
    "intro": "Switching back and forth between a social feed and a downloader slows everything down when you are saving several clips in one sitting. With ClipDock’s background clipboard detection and Picture in Picture window turned on, tapping Copy link inside any supported app queues the download right away without leaving your feed.",
    "overview": {
      "title": "Why Picture in Picture is required and when to use Copy-to-Download",
      "sections": [
        {
          "title": "Why iOS needs Picture in Picture for background clipboard detection",
          "text": "Apple’s iOS privacy rules prevent background apps from silently reading your clipboard on their own. Keeping ClipDock’s small Picture in Picture floating window on screen—showing Copy a link to download—keeps the app active enough to spot supported URLs the moment you copy them."
        },
        {
          "title": "Three toggles that must be turned on together",
          "text": "Inside Extract → Video, turn on Fill from Clipboard, Auto-download Links, and Detect in Background before switching away. Turning on notifications is optional, but it lets you see a banner each time a copied link starts downloading without opening ClipDock."
        },
        {
          "title": "Copy-to-Download vs. Batch downloading a whole creator page",
          "text": "Use Copy-to-Download when you are cherry-picking individual clips from different creators across your feed. When you want dozens of videos from one creator’s page or a single YouTube playlist, loading that page URL in Batch is faster than copying links one by one.",
          "link": {
            "label": "Batch download a YouTube playlist",
            "href": "/articles/download-youtube-playlist-iphone/"
          }
        },
        {
          "title": "When to switch back to manual pasting",
          "text": "Auto-download uses your saved download preferences without opening Select Quality for every link. If a specific post fails to queue or you want to inspect multiple resolutions first, paste that link manually in Extract → Video.",
          "link": {
            "label": "Paste and pick quality manually for a TikTok link",
            "href": "/articles/download-tiktok-video-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "Copying a link in another app does not trigger a download",
        "text": "First confirm that the Picture in Picture window is still visible (or tucked at the screen edge) and displays Copy a link to download. If PiP is still running, try pasting the same URL manually inside ClipDock—if manual extraction also fails, the source post itself is restricted or unsupported."
      }
    ],
    "faq": [
      {
        "question": "Does clipboard detection keep working if I lock my iPhone or swipe ClipDock closed?",
        "answer": "No. Locking the screen, closing the Picture in Picture window, or force-quitting ClipDock interrupts background detection. Reopen ClipDock and confirm Detect in Background and PiP are active before copying more links."
      },
      {
        "question": "Should I use Copy-to-Download or Batch for saving a creator’s videos?",
        "answer": "Use Copy-to-Download when picking isolated posts across your feed from different accounts. Use Batch when you want to load and queue multiple uploads from one specific creator profile or playlist URL."
      }
    ],
    "steps": [
      {
        "title": "Turn on clipboard and background toggles in ClipDock",
        "text": "Go to Extract → Video in ClipDock and enable Fill from Clipboard, Auto-download Links, and Detect in Background. Grant notification permission if you want banner alerts whenever a copied link enters the queue."
      },
      {
        "title": "Keep the Picture in Picture window active as you switch apps",
        "text": "Leave ClipDock for TikTok, Instagram, X, or another supported app and make sure the floating Picture in Picture box reads Copy a link to download. If it covers part of the video, swipe it to the left or right screen edge—do not tap its close button."
      },
      {
        "title": "Tap Copy link on any post you want to save",
        "text": "Open the video’s Share sheet and choose Copy link. ClipDock detects the URL automatically and starts the task in the background while you stay in your feed."
      },
      {
        "title": "Verify queued, finished, and failed tasks in Manager",
        "text": "Give each copied link a moment to register before copying the next one. When your browsing session is done, return to ClipDock’s Manager tab to review Active, Done, and Failed tasks and export any finished videos to Photos."
      }
    ],
    "exampleNote": "The recording shows copied links being detected and download tasks being created in the background. Notifications do not confirm that every file finished downloading or was saved to Photos."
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
