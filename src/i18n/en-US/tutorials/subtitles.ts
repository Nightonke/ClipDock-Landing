import type { TutorialCopy } from "../../types";
export const copy: Record<string, TutorialCopy> = {
  "extract-youtube-subtitles-iphone": {
    "title": "How to extract YouTube subtitles and captions on iPhone and iPad",
    "description": "Download existing YouTube caption tracks as SRT, VTT, TTML, or JSON3 files on iPhone or iPad with ClipDock. Select languages, pick a format, and save to Files.",
    "intro": "Copying transcript lines manually out of YouTube’s description pane loses timestamps and breaks formatting. When a YouTube video already carries creator-uploaded or auto-generated subtitles, ClipDock extracts those caption tracks straight from the video URL so you can export clean SRT or VTT files to Apple Files or share them to an editor.",
    "overview": {
      "title": "Before you extract: caption formats, auto-generated tracks, and limits",
      "sections": [
        {
          "title": "Subtitle track files (SRT/VTT) vs. burned-in video captions",
          "text": "Extracting subtitles downloads standalone text-and-timecode files—not a video with captions baked onto the picture. SRT and VTT open directly in video editors, subtitle players, and plain-text viewers in Files (making them easy to read like TXT transcripts), whereas burned-in captions require downloading the video itself.",
          "link": {
            "label": "Download the YouTube video MP4 separately",
            "href": "/articles/download-youtube-video-iphone/"
          }
        },
        {
          "title": "Existing YouTube tracks only—no transcription or auto-translation",
          "text": "ClipDock retrieves subtitle tracks already hosted on YouTube, including tracks marked auto-generated. It does not transcribe spoken audio when a video has zero captions, and it does not auto-translate subtitles into languages YouTube has not provided on that video."
        },
        {
          "title": "Picking the right format: SRT, VTT, TTML, JSON3, or SRV1–3",
          "text": "Start with SRT if you want maximum compatibility across CapCut, Premiere, desktop media players, or text editing. Choose VTT (WebVTT) for web video players, or TTML, JSON3, and SRV1–SRV3 when a specialized tool asks for YouTube’s structured XML/JSON timing data."
        }
      ]
    },
    "tips": [
      {
        "title": "Extraction reports no captions available",
        "text": "Open the video on YouTube and tap the CC icon to verify at least one caption track exists. Also confirm you pasted an individual video share link rather than a channel or playlist URL—if the creator disabled captions and YouTube has not auto-generated any, ClipDock cannot create them."
      },
      {
        "title": "Typos or odd line breaks in auto-generated tracks",
        "text": "Tracks labeled auto-generated come from YouTube’s speech recognition and regularly misspell names, jargon, or punctuation. After saving the SRT or VTT file to Files, proofread technical terms and cue timing against the video before publishing."
      }
    ],
    "faq": [
      {
        "question": "Can ClipDock extract YouTube auto-generated captions?",
        "answer": "Yes, whenever YouTube provides them on the video. After extraction finishes, look for tracks tagged auto-generated alongside any creator-uploaded languages."
      },
      {
        "question": "Can I download multiple subtitle languages at once?",
        "answer": "Yes. Tap the selection circle next to each language you want—or tap Select all—and Export captions will bundle every selected track in your chosen format."
      },
      {
        "question": "Does this feature auto-translate captions or transcribe videos without subtitles?",
        "answer": "No. It extracts caption tracks that already exist on YouTube. The tool shown here does not generate speech-to-text transcripts or machine-translate tracks into missing languages."
      },
      {
        "question": "Why do captions save to Files instead of Apple Photos?",
        "answer": "Subtitles are text/timing files (.srt, .vtt, .ttml, .json3) rather than photos or videos, so iOS Photos cannot store them. Choose Save to Files to keep them in the Files app, or Share to send them straight to another app."
      }
    ],
    "steps": [
      {
        "title": "Copy the individual YouTube video link and paste it",
        "text": "Tap Share → Copy link on the individual YouTube video (not a playlist or channel page). In ClipDock, open Extract at the bottom, switch to the Subtitles tab at the top, and tap Paste to enter the URL."
      },
      {
        "title": "Run caption extraction",
        "text": "Confirm the video URL looks complete and tap Extract. Wait while the button displays “Extracting captions…”—ClipDock queries the caption tracks hosted on YouTube without downloading the video file."
      },
      {
        "title": "Select one or more caption language tracks",
        "text": "Tap the circle beside each track you need, or tap Select all to grab every available language. Pay attention to each row’s language label and whether it is marked auto-generated."
      },
      {
        "title": "Pick your export format",
        "text": "Tap Format: SRT to open Caption format, then select SRT, VTT, TTML, JSON3, SRV1, SRV2, or SRV3 and check the format status shown beneath each selected track.",
        "sections": [
          {
            "title": "When to stay with SRT vs. switch to VTT or JSON3",
            "text": "Leave Format on SRT for most video editors, study notes, and plain-text reading. Switch to VTT for HTML5 web players, or pick TTML/JSON3/SRV1–3 only if your downstream app specifically requires those formats."
          }
        ]
      },
      {
        "title": "Export to Apple Files or share to another app",
        "text": "Tap Export captions—the number in parentheses shows how many tracks will be exported—then pick Save to Files or Share from the Export to menu.",
        "sections": [
          {
            "title": "Save to Files for editing or plain-text reading",
            "text": "Tap Save to Files, choose a folder on iCloud Drive or On My iPhone, and confirm. You can open saved SRT or VTT files in Files or any text/notes editor afterward."
          },
          {
            "title": "Share directly to another app",
            "text": "Tap Share to open the iOS share sheet and hand the caption files off to AirDrop, Mail, Notes, or an editing app. Only download and reuse captions you own or have permission to work with."
          }
        ]
      }
    ],
    "exampleNote": "The screenshots use English app controls and show two available English tracks. They reach the export menu, not a completed file save. This workflow extracts existing captions; it does not translate or transcribe audio."
  }
};
