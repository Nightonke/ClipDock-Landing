import type { TutorialCopy } from "../../types";
export const copy: Record<string, TutorialCopy> = {
  "extract-youtube-subtitles-iphone": {
    "title": "How to extract YouTube subtitles and captions on iPhone and iPad",
    "description": "Save YouTube captions as SRT or VTT files on iPhone or iPad. Compare two English tracks in ClipDock and check which tracks your chosen format supports.",
    "intro": "If you see Subtitles under Extract, paste the YouTube video link there. A video can have two caption tracks in the same language. Check the label and the blue checkmark before you export.",
    "overview": {
      "title": "Which track do you need?",
      "sections": [
        {
          "title": "Text you can turn on and off",
          "text": "A subtitle file contains words and the times they appear. If the words stay on screen when you turn off captions, they may be part of the picture. ClipDock can only export the tracks it lists.",
          "link": {
            "label": "Save the YouTube video separately",
            "href": "/articles/download-youtube-video-iphone/"
          }
        },
        {
          "title": "Two English tracks for the same video",
          "text": "In step 3, English (auto-generated) is selected. English (United Kingdom) appears on a separate row. To save just the UK track, select it and clear the checkmark from the first row."
        },
        {
          "title": "A format your player can open",
          "text": "Check which subtitle files your player or editor accepts. SRT and VTT both keep timing. If the player asks for WebVTT, choose VTT."
        }
      ]
    },
    "tips": [
      {
        "title": "No tracks appear",
        "text": "Open the individual video on YouTube and check its CC menu. If captions are available, copy that video’s link again. Tracks you can see on YouTube may still be missing from the results in ClipDock."
      },
      {
        "title": "Names or timings look wrong",
        "text": "Compare the caption with the same passage in the video. For an auto-generated track, check proper names and the timing of speaker changes before reusing the text."
      }
    ],
    "faq": [
      {
        "question": "Can I save auto-generated captions?",
        "answer": "Yes, if a row marked auto-generated appears and lists the format you need."
      },
      {
        "question": "Can I save several languages at once?",
        "answer": "Yes. Tap each track you want, or use Select all for every track available in the current format."
      },
      {
        "question": "Can I choose a language that isn’t listed?",
        "answer": "No. ClipDock doesn’t translate captions or transcribe speech. Changing the file format leaves the language unchanged."
      },
      {
        "question": "How do I check that captions match the video?",
        "answer": "Load the saved subtitle file alongside the same cut of the video in a player that supports it. Check a line near the start and another near the end, especially if you trimmed the video."
      }
    ],
    "steps": [
      {
        "title": "Copy the video link",
        "text": "On the YouTube video, tap Share → Copy link. In ClipDock, open Extract → Subtitles and tap Paste."
      },
      {
        "title": "Find the available captions",
        "text": "Tap Extract. When the results appear, check the video title and duration above the list."
      },
      {
        "title": "Select the tracks",
        "text": "Tap the circles next to the tracks you want. The screen here shows two tracks, but only one blue checkmark. That’s why the button reads Export captions (1)."
      },
      {
        "title": "Choose a format",
        "text": "Tap the SRT format button to open Caption format. Along with SRT and VTT, the menu shows TTML, JSON3, SRV1, SRV2 and SRV3. The smaller text under each track lists its available formats.",
        "sections": [
          {
            "title": "Check the selection again",
            "text": "Changing formats can clear a track’s checkmark if that format is unavailable. If the selection changes, choose a format the tracks have in common or export them separately."
          }
        ]
      },
      {
        "title": "Save or share the caption files",
        "text": "Tap Export captions. In the last screenshot both English tracks are checked, so the button shows (2). Choose a destination from Export to.",
        "sections": [
          {
            "title": "Keep a copy in Files",
            "text": "Tap Save to Files, choose a folder and confirm. For a project with several videos, keep each subtitle file next to its matching clip."
          },
          {
            "title": "Send to another app",
            "text": "Tap Share and choose a destination from the iOS share sheet. Only download and reuse captions you own or have permission to work with."
          }
        ]
      }
    ],
    "exampleNote": "The screenshots use English app controls and show two available English tracks. They reach the export menu, not a completed file save. This workflow extracts existing captions; it does not translate or transcribe audio."
  }
};
